import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Icons as I } from '../../../components/Icons';
import { Avatar, StatusPill, Button, Badge, Toggle } from '../../../components/UI';
import { INSTITUTIONS, ADMINS } from '../../../mockData';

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
  const d = new Date(iso);
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
}

export const InstitutionView = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [inst, setInst] = useState(INSTITUTIONS.find(i => i.id === Number(id)));

  if (!inst) return <div className="content-narrow"><p>Instituição não encontrada.</p></div>;

  const creator = ADMINS.find((a) => a.id === inst.created_by);
  const addr = [inst.street && `${inst.street}, ${inst.number || "s/n"}`, inst.neighborhood, `${inst.city} – ${inst.state}`, inst.cep].filter(Boolean).join(" · ");

  const onToggleStatus = () => {
    const next = inst.status === "ativo" ? "inativo" : "ativo";
    setInst({ ...inst, status: next });
  };

  const onDelete = () => {
    if (window.confirm(`Tem certeza que deseja excluir ${inst.name}?`)) {
      navigate('/admin/institutions');
    }
  };

  return (
    <div className="content-narrow">
      <button className="back-link" onClick={() => navigate("/admin/institutions")}>{I.arrowLeft({ size: 16 })} Voltar para instituições</button>

      <div className="card view-hero">
        <div className="view-hero-main">
          <Avatar name={inst.name} size="lg" />
          <div style={{ minWidth: 0 }}>
            <h2 className="view-name" title={inst.name}>{inst.name}</h2>
            <div className="view-sub">{I.tag({ size: 15 })} {inst.area_of_activity} · <span className="mono">#{String(inst.id).padStart(3, "0")}</span></div>
            <div className="row" style={{ gap: 8, marginTop: 10, flexWrap: "wrap" }}>
              <StatusPill value={inst.status} />
              {inst.validated && <Badge tone="blue">{I.checkCircle({ size: 13 })} Validada</Badge>}
            </div>
          </div>
        </div>
        <div className="row" style={{ gap: 10 }}>
          <Button variant="ghost" icon={I.edit} onClick={() => navigate(`/admin/institutions/${inst.id}/edit`)}>Editar</Button>
          <Button variant="danger-ghost" icon={I.trash} onClick={onDelete}>Excluir</Button>
        </div>
      </div>

      <div className="view-grid">
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div className="card card-pad">
            <div className="section-title">Sobre a instituição</div>
            <p className="view-desc">{inst.description}</p>
          </div>

          <div className="card card-pad">
            <div className="section-title">Tipos de atendimento</div>
            {inst.services && inst.services.length ? (
              <div className="chips">{inst.services.map((s) => <span className="tag" key={s}>{I.dot({ size: 8 })}{s}</span>)}</div>
            ) : <p className="muted" style={{ margin: 0 }}>Nenhum serviço cadastrado.</p>}
          </div>

          <div className="card card-pad">
            <div className="section-title">Contato</div>
            <div className="detail-list">
              <Row icon={I.phone} label="Telefone">{inst.phone || <span className="muted">Não informado</span>}</Row>
              <Row icon={I.mail} label="E-mail">{inst.email || <span className="muted">Não informado</span>}</Row>
              <Row icon={I.globe} label="Site">{inst.website ? <a className="linklike" href="#" onClick={(e) => e.preventDefault()}>{inst.website}</a> : <span className="muted">Não informado</span>}</Row>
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

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div className="card card-pad">
            <div className="section-title">Visibilidade</div>
            <div className="vis-box">
              <div>
                <div className="mod-title">{inst.status === "ativo" ? "Visível no catálogo" : "Oculta do catálogo"}</div>
                <div className="hint">{inst.status === "ativo" ? "Aparece nas buscas públicas." : "Não aparece para usuários."}</div>
              </div>
              <Toggle on={inst.status === "ativo"} onChange={onToggleStatus} label="Visibilidade" />
            </div>
          </div>

          <div className="card card-pad">
            <div className="section-title">Registro</div>
            <dl className="kv">
              <dt>Cadastrada por</dt>
              <dd>{creator ? <span className="row" style={{ gap: 8 }}><Avatar name={creator.name} size="sm" />{creator.name.split(" ")[0]} {creator.name.split(" ").slice(-1)}</span> : "—"}</dd>
              <dt>Data de cadastro</dt><dd>{fmtDate(inst.created_at)}</dd>
              <dt>Validação</dt><dd>{inst.validated ? "Conferida pela equipe" : "Pendente"}</dd>
              <dt>ID interno</dt><dd className="mono">#{String(inst.id).padStart(3, "0")}</dd>
            </dl>
          </div>

          <div className="card card-pad note-card">
            {I.info({ size: 17 })}
            <p>A página pública é gerada e atualizada automaticamente a cada edição (RF28/RF29).</p>
          </div>
        </div>
      </div>
    </div>
  );
};
