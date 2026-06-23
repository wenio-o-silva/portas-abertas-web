import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Icons as I } from '../../../components/Icons';
import { Card } from '../../../components/public/Card';
import { Sparkle } from '../../../components/public/GenerativeArt';
import { institutionService } from '../../../services/institutionService';

function DoorTile({ variant }) {
  // variant: 'open-purple' | 'open-yellow' | 'closed' | 'open-lav'
  const map = {
    "open-purple": { fill: "#8c00ef", open: true },
    "open-yellow": { fill: "#ffdf29", open: true },
    "open-lav": { fill: "#be97eb", open: true },
    "closed": { fill: "#f8f3fe", open: false },
  };
  const v = map[variant] || map.closed;
  return (
    <svg viewBox="0 0 40 56" fill="none" stroke="#160d22" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="4" width="32" height="48" rx="2.5" fill={v.open ? "#ffffff" : v.fill} />
      {v.open ? (
        <>
          <path d="M22 8 12 11 a2 2 0 0 0-1.4 1.9 V48 H22 Z" fill={v.fill} />
          <path d="M22 8 V48" />
          <circle cx="19" cy="30" r="1.3" fill="#160d22" stroke="none" />
        </>
      ) : (
        <>
          <rect x="10" y="10" width="20" height="16" rx="1.5" fill="rgba(0,0,0,.12)" stroke="none" />
          <rect x="10" y="30" width="20" height="16" rx="1.5" fill="rgba(0,0,0,.12)" stroke="none" />
          <circle cx="30" cy="30" r="1.4" fill="#160d22" stroke="none" />
        </>
      )}
    </svg>
  );
}

function Marquee() {
  const words = ["Acolher", "Conectar", "Incluir"];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0,1].map((k) => (
          <span key={k}>
            {words.concat(words).map((w, i) => (
              <span key={i} style={{ padding: 0 }}>
                {w}
                <svg className="ms" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round">
                  <line x1="50" y1="6" x2="50" y2="94"/><line x1="6" y1="50" x2="94" y2="50"/>
                  <line x1="19" y1="19" x2="81" y2="81"/><line x1="81" y1="19" x2="19" y2="81"/>
                </svg>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

export const Home = () => {
  const navigate = useNavigate();
  const [institutions, setInstitutions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInstitutions = async () => {
      try {
        const data = await institutionService.getAllPublic();
        setInstitutions(data);
      } catch (error) {
        console.error("Erro ao buscar instituições:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInstitutions();
  }, []);

  const location = useLocation();
  useEffect(() => {
    if (location.hash === '#como-funciona' && !loading) {
      setTimeout(() => {
        const el = document.getElementById('como-funciona');
        const container = document.querySelector('.public-app-container');
        if (el) {
          if (container) {
            container.scrollTo({ top: el.offsetTop - 82, behavior: "smooth" });
          } else {
            window.scrollTo({ top: el.offsetTop - 82, behavior: "smooth" });
          }
        }
      }, 100);
    }
  }, [location.hash, loading]);

  const cities = new Set(institutions.filter(x => x.endereco?.cidade).map((x) => x.endereco.cidade)).size;
  // O backend retorna um array de servicos
  const areas = new Set(institutions.flatMap((x) => x.servicos || [])).size;
  const featured = institutions.slice(0, 3);
  const tiles = ["open-purple", "open-yellow", "closed", "closed", "open-lav", "open-purple"];
  
  const steps = [
    { n: "01", k: "s1", ic: "search", t: "Busca", d: "Pesquise por nome, cidade ou tipo de atendimento que você precisa." },
    { n: "02", k: "s2", ic: "filter", t: "Filtra", d: "Refine por área de atuação e encontre o apoio mais próximo." },
    { n: "03", k: "s3", ic: "checkCircle", t: "Confia", d: "Todas as instituições são conferidas e validadas pela equipe." },
    { n: "04", k: "s4", ic: "phone", t: "Conecta", d: "Fale direto com a instituição por telefone, e-mail ou redes." },
  ];

  return (
    <>
      <section className="hh">
        <div className="hh-in">
          <div className="hh-copy">
            <span className="hh-badge">{I.shield({ size: 14 })} Catálogo validado · Norte do PR</span>
            <h1>Boas-vindas<br/>ao <span className="pp">Portas<br/>Abertas</span><span className="dot">.</span></h1>
            <p className="hh-lead">Encontre instituições, clínicas e coletivos que cuidam do neurodesenvolvimento — reunidos em um só lugar, fáceis de encontrar e acolhedores de verdade.</p>
            <div className="hh-actions">
              <button className="hh-btn primary" onClick={() => navigate("/catalogo")}>{I.search({ size: 18 })} Buscar instituições</button>
              <button className="hh-btn ghost" onClick={() => navigate("/cadastrar")}>{I.plus({ size: 18 })} Cadastrar instituição</button>
            </div>
            <div className="hh-stats">
              <div className="hh-stat accent"><b>{institutions.length}+</b><span>Instituições</span></div>
              <div className="hh-stat"><b>{cities}</b><span>Cidades</span></div>
              <div className="hh-stat"><b>{areas}</b><span>Áreas de atuação</span></div>
            </div>
          </div>
          <div className="hh-art">
            <span className="hh-sticker">Vem conhecer</span>
            <div className="hh-frame">
              <div className="doors-grid">
                {tiles.map((v, i) => <div className="door-tile" key={i}><DoorTile variant={v} /></div>)}
              </div>
              <div className="hh-frame-cap">
                <span className="cap-t">Portas que se abrem</span>
                <span className="cap-b">{institutions.length} ativas</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      <section className="home-sec">
        <div className="cta-cards">
          <article className="cta-card lav">
            <span className="cta-num">01</span>
            <h3>Encontre instituições perto de você</h3>
            <p>Busque por cidade e área de atuação e descubra o atendimento certo, com informações claras e confiáveis.</p>
            <button className="hh-btn" onClick={() => navigate("/catalogo")}>Explorar catálogo {I.chevRight({ size: 16 })}</button>
          </article>
          <article className="cta-card hi">
            <span className="cta-num">02</span>
            <h3>Cadastre sua instituição no catálogo</h3>
            <p>É gratuito. Envie os dados da sua instituição e, após a conferência da equipe, ela entra no Portas Abertas.</p>
            <button className="hh-btn" onClick={() => navigate("/cadastrar")}>Cadastrar agora {I.chevRight({ size: 16 })}</button>
          </article>
        </div>
      </section>

      <section className="home-sec">
        <div className="sec-head">
          <div>
            <span className="sec-eyebrow">{I.tag({ size: 12 })} Em destaque</span>
            <h2 className="sec-h2" style={{ marginTop: 12 }}>Instituições para conhecer</h2>
          </div>
          <button className="sec-link btn-more" onClick={() => navigate("/catalogo")}>
            Ver todas {I.arrowRight ? I.arrowRight({ size: 15 }) : I.chevRight({ size: 15 })}
          </button>
        </div>
        <div className="cat-grid">
          {loading ? (
            <p>Carregando instituições...</p>
          ) : featured.length === 0 ? (
            <p>Nenhuma instituição em destaque no momento.</p>
          ) : (
            featured.map((inst) => <Card key={inst.uuid || inst.id} inst={inst} />)
          )}
        </div>
      </section>

      <section className="how" id="como-funciona">
        <div className="how-in">
          <span className="sec-eyebrow">{I.info({ size: 12 })} Como funciona</span>
          <h2 className="sec-h2">Quatro passos.<br/>Zero burocracia.</h2>
          <p className="how-lead">Do primeiro clique até o contato com a instituição, tudo foi pensado para ser simples, claro e tranquilo.</p>
          <div className="steps">
            {steps.map((s) => (
              <article className={"step " + s.k} key={s.n}>
                <div className="step-top">
                  <span className="step-ico">{(I[s.ic] || I.info)({ size: 22 })}</span>
                  <span className="step-num">{s.n}</span>
                </div>
                <h4>{s.t}</h4>
                <p>{s.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="final">
        <div className="final-in">
          <div>
            <h2>Toda porta começa com um <span className="hl">olhar atento</span>.</h2>
            <p>Conhece uma instituição que faz a diferença? Ajude mais famílias a encontrarem apoio — cadastre e fortaleça a rede.</p>
          </div>
          <button className="final-cta" onClick={() => navigate("/cadastrar")}>{I.plus({ size: 18 })} Cadastrar instituição</button>
        </div>
      </section>
    </>
  );
};