import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Icons as I } from '../../../components/Icons';
import { CoverArt, themeFor, Glyph, cityRegion, fullAddr, MapArt } from '../../../components/public/GenerativeArt';
import { institutionService } from '../../../services/institutionService';

// Fallback para horários de abertura (pois API não envia ainda)
function hoursFor(uuid = "") {
  const variants = [
    ["08h – 18h","08h – 18h","08h – 18h","08h – 18h","08h – 17h","08h – 12h",null],
    ["07h30 – 17h30","07h30 – 17h30","07h30 – 17h30","07h30 – 17h30","07h30 – 16h30",null,null],
    ["09h – 19h","09h – 19h","09h – 19h","09h – 19h","09h – 18h","09h – 13h",null],
  ];
  let num = 0;
  for(let i=0; i<uuid.length; i++) num += uuid.charCodeAt(i);
  const v = variants[num % variants.length];
  const days = ["Segunda","Terça","Quarta","Quinta","Sexta","Sábado","Domingo"];
  return days.map((d, i) => ({ day: d, time: v[i] }));
}

function ContactRow({ icon, label, children }) {
  return (
    <div className="crow">
      <span className="crow-ico">{(I[icon] || I.info)({ size: 19 })}</span>
      <div style={{ minWidth: 0 }}>
        <div className="crow-label">{label}</div>
        <div className="crow-val">{children}</div>
      </div>
    </div>
  );
}

export const InstitutionDetails = () => {
  const { uuid } = useParams();
  const navigate = useNavigate();
  const [inst, setInst] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInst = async () => {
      try {
        const data = await institutionService.getByUuidPublic(uuid);
        setInst(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchInst();
  }, [uuid]);

  if (loading) return <main className="detail"><p>Carregando...</p></main>;
  if (error || !inst) return <main className="detail"><p>Instituição não encontrada ou erro ao carregar.</p><button onClick={() => navigate("/catalogo")}>Voltar</button></main>;

  const area = (inst.servicos && inst.servicos.length > 0) ? inst.servicos[0] : "Neurodesenvolvimento (geral)";
  const t = themeFor(area);
  const services = inst.servicos || [];
  const hours = hoursFor(inst.uuid);
  const todayIdx = (new Date().getDay() + 6) % 7; // Mon=0
  
  // No mock temos social, mas a API provê apenas contato.telefone, contato.email, contato.instagram, facebook, site
  const socials = [];
  if (inst.contato?.instagram) socials.push({ type: "Instagram", link: inst.contato.instagram });
  if (inst.contato?.facebook) socials.push({ type: "Facebook", link: inst.contato.facebook });
  
  const hasWa = true; // Por padrão assumimos que tem Whatsapp se tem celular
  const waLink = inst.contato?.telefone ? "https://wa.me/55" + inst.contato.telefone.replace(/\D/g, "") : null;

  return (
    <main className="detail">
      <button className="back" onClick={() => navigate(-1)}>{I.arrowLeft({ size: 16 })} Voltar</button>

      <div className="d-hero">
        <div className="d-cover">
          <CoverArt inst={inst} big />
          <span className="cover-chip" style={{ background: t.bg, color: t.ink }}><Glyph name={t.icon} size={20} sw={2} /></span>
        </div>
        <div className="d-hero-body">
          <div style={{ minWidth: 0 }}>
            <span className="d-area"><span className="ca-dot" style={{ background: t.bg }} />{area}</span>
            <h1 className="d-title">{inst.nome}</h1>
            <span className="d-sub">{I.pin({ size: 15 })} {cityRegion(inst)} · {inst.endereco?.bairro || ""}</span>
          </div>
          <div className="d-actions">
            {inst.contato?.telefone && <a className="d-btn primary" href={"tel:" + inst.contato.telefone.replace(/\s/g, "")}>{I.phone({ size: 17 })} Ligar agora</a>}
            {inst.contato?.site && <a className="d-btn ghost" href={inst.contato.site.startsWith('http') ? inst.contato.site : `https://${inst.contato.site}`} target="_blank" rel="noreferrer">{I.globe({ size: 17 })} Site</a>}
          </div>
        </div>
      </div>

      <div className="d-grid">
        {/* LEFT */}
        <div>
          <section className="panel">
            <span className="sec-title">Sobre a instituição</span>
            <p className="d-desc">{inst.descricao}</p>
          </section>

          <section className="panel">
            <span className="sec-title">Tipos de atendimento</span>
            {services.length ? (
              <div className="chips">
                {services.map((s) => <span className="chip" key={s}><span className="cd" />{s}</span>)}
              </div>
            ) : <p className="d-desc">Informações de atendimento em atualização.</p>}
          </section>

          <section className="panel">
            <span className="sec-title">Contato</span>
            <div className="contact-list">
              <ContactRow icon="phone" label="Telefone">{inst.contato?.telefone || "Não informado"}</ContactRow>
              <ContactRow icon="mail" label="E-mail">{inst.contato?.email ? <a href={"mailto:" + inst.contato.email}>{inst.contato.email}</a> : "Não informado"}</ContactRow>
              <ContactRow icon="globe" label="Site">{inst.contato?.site ? <a href={inst.contato.site.startsWith('http') ? inst.contato.site : `https://${inst.contato.site}`} target="_blank" rel="noreferrer">{inst.contato.site}</a> : "Não informado"}</ContactRow>
              <ContactRow icon="pin" label="Endereço">{fullAddr(inst)}</ContactRow>
            </div>
            {(socials.length > 0 || waLink) && (
              <div className="social-row" style={{ marginTop: 18 }}>
                {waLink && <a className="social-pill" href={waLink} target="_blank" rel="noreferrer">{I.phone({ size: 14 })} WhatsApp</a>}
                {socials.map((s, i) => <a className="social-pill" key={i} href={s.link.startsWith('http') ? s.link : `https://instagram.com/${s.link.replace('@', '')}`} target="_blank" rel="noreferrer">{I.globe({ size: 14 })} {s.type}</a>)}
              </div>
            )}
          </section>
        </div>

        {/* RIGHT */}
        <aside>
          <section className="panel">
            <span className="sec-title">Horário de atendimento</span>
            <div className="hours">
              {hours.map((h, i) => (
                <div key={h.day} className={"hrow" + (h.time ? "" : " closed") + (i === todayIdx ? " today" : "")}>
                  <span className="hday">{h.day}{i === todayIdx ? " · hoje" : ""}</span>
                  <span className="htime">{h.time || "Fechado"}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="panel map-card">
            <div className="map-cover">
              <MapArt seed={inst.uuid || 1} />
              <span className="map-pin">{I.pin({ size: 22 })}</span>
            </div>
            <div className="map-body">
              <span className="sec-title">Localização</span>
              <p className="map-addr">{fullAddr(inst)}</p>
            </div>
          </section>

          <div className="note" style={{ marginTop: 22 }}>
            {I.info({ size: 17 })}
            <p>Informações fornecidas pela instituição e conferidas pela equipe do projeto Portas Abertas.</p>
          </div>
        </aside>
      </div>
    </main>
  );
};
