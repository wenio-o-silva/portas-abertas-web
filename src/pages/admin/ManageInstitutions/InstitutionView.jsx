import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Icons as I } from '../../../components/Icons';
import { Avatar, StatusPill, Button, Badge, Toggle } from '../../../components/UI';
// ADMINS is removed, so we won't display creator name if it's not from API

function Row({ icon, label, children }) {
  return (
    <div className="detail-row">
      <span className="detail-ico">{icon({ size: 18 })}</span>
      <div style={{ minWidth: 0 }}>
        <div className="detail-label">{label}</div>
        <div className="detail-val">{children}</div>
      </div>
    </div>
  );
}

function fmtDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
}

export function InstitutionView({ institutions, onToggleStatus, onDelete }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const inst = institutions.find(i => i.uuid === id);

  if (!inst) return <div style={{ padding: 20 }}>Instituição não encontrada</div>;

  const end = inst.endereco || {};
  const con = inst.contato || {};
  const addr = [end.logradouro && `${end.logradouro}, ${end.numero || "s/n"}`, end.bairro, end.cidade && `${end.cidade} – ${end.estado}`, end.cep].filter(Boolean).join(" · ");

  return (
    <div className="content-narrow">
      <button className="back-link" onClick={() => navigate('/admin/institutions')}>{I.arrowLeft({ size: 16 })} Voltar para instituições</button>

      {/* Header card */}
      <div className="card view-hero">
        <div className="view-hero-main">
          <Avatar name={inst.nome} size="lg" />
          <div style={{ minWidth: 0 }}>
            <h2 className="view-name" title={inst.nome}>{inst.nome}</h2>
            <div className="view-sub">{I.tag({ size: 15 })} {inst.area_of_activity || "Não informada"}</div>
            <div className="row" style={{ gap: 8, marginTop: 10, flexWrap: "wrap" }}>
              <StatusPill value={inst.status} />
              {inst.validated && <Badge tone="blue">{I.checkCircle({ size: 13 })} Validada</Badge>}
            </div>
          </div>
        </div>
        <div className="row" style={{ gap: 10 }}>
          <Button variant="ghost" icon={I.edit} onClick={() => navigate(`/admin/institutions/${inst.uuid}/edit`)}>Editar</Button>
          <Button variant="danger-ghost" icon={I.trash} onClick={() => onDelete(inst)}>Excluir</Button>
        </div>
      </div>

      <div className="view-grid">
        {/* Left */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div className="card card-pad">
            <div className="section-title">Sobre a instituição</div>
            <p className="view-desc">{inst.descricao}</p>
          </div>

          <div className="card card-pad">
            <div className="section-title">Tipos de atendimento</div>
            {inst.servicos && inst.servicos.length ? (
              <div className="chips">{inst.servicos.map((s) => <span className="tag" key={s}>{I.dot({ size: 8 })}{s}</span>)}</div>
            ) : <p className="muted" style={{ margin: 0 }}>Nenhum serviço cadastrado.</p>}
          </div>

          <div className="card card-pad">
            <div className="section-title">Contato</div>
            <div className="detail-list">
              <Row icon={I.phone} label="Telefone">{con.telefone || <span className="muted">Não informado</span>}</Row>
              <Row icon={I.mail} label="E-mail">{con.email || <span className="muted">Não informado</span>}</Row>
              <Row icon={I.globe} label="Site">{con.site ? <a className="linklike" href={con.site.startsWith('http') ? con.site : `http://${con.site}`} target="_blank" rel="noreferrer">{con.site}</a> : <span className="muted">Não informado</span>}</Row>
              <Row icon={I.pin} label="Endereço">{addr || <span className="muted">Não informado</span>}</Row>
            </div>
            {inst.social && inst.social.length > 0 && (
              <>
                <hr className="divider" style={{ margin: "16px 0" }} />
                <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
                  {inst.social.map((s, i) => <span className="badge badge-outline" key={i}>{s.type}</span>)}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div className="card card-pad">
            <div className="section-title">Visibilidade</div>
            <div className="vis-box">
              <div>
                <div className="mod-title">{inst.status === "ativo" ? "Visível no catálogo" : "Oculta do catálogo"}</div>
                <div className="hint">{inst.status === "ativo" ? "Aparece nas buscas públicas." : "Não aparece para usuários."}</div>
              </div>
              <Toggle on={inst.status === "ativo"} onChange={() => onToggleStatus(inst)} label="Visibilidade" />
            </div>
          </div>

          <div className="card card-pad note-card">
            {I.info({ size: 17 })}
            <p>A página pública é gerada e atualizada automaticamente a cada edição (RF28/RF29).</p>
          </div>
        </div>
      </div>
    </div>
  );
}
