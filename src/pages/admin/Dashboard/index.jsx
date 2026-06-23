import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Icons as I } from '../../../components/Icons';
import { Avatar, StatusPill, Button, Badge } from '../../../components/UI';
import { Topbar } from '../../../components/AdminLayout';
import { shortArea } from '../../../mockData';
import { institutionService } from '../../../services/institutionService';

function Stat({ icon, val, label, tone, delta }) {
  return (
    <div className="stat" style={{ background: `color-mix(in srgb, var(--${tone}-soft) 36%, var(--surface))` }}>
      <div className="stat-top">
        <div className="stat-ico" style={{ background: `var(--${tone}-soft)`, color: `var(--${tone}-ink)` }}>{icon({ size: 22 })}</div>
        {delta && <span className="stat-delta">{I.trendUp({ size: 14 })}{delta}</span>}
      </div>
      <div>
        <div className="stat-val">{val}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}

const QA_TILES = [
  { id: "institutions/new", tone: "p", icon: I.plus, label: "Cadastrar instituição" },
  { id: "institutions", tone: "l", icon: I.list, label: "Gerenciar catálogo" },
  { id: "requests", tone: "y", icon: I.inbox, label: "Analisar solicitações" },
  { id: "users/new", tone: "w", icon: I.users, label: "Novo administrador" },
];

function fmtRel(iso) {
  const d = new Date(iso), now = new Date("2026-06-05T12:00:00");
  const h = Math.round((now - d) / 36e5);
  if (h < 1) return "agora há pouco";
  if (h < 24) return `há ${h}h`;
  const days = Math.round(h / 24);
  return days === 1 ? "ontem" : `há ${days} dias`;
}

export function Dashboard() {
  const navigate = useNavigate();
  const go = (route) => navigate(`/admin/${route}`);
  
  const [institutions, setInstitutions] = React.useState([]);
  const admins = [];
  const currentAdmin = { id: 1, name: "Admin" }; // Mocked current admin

  React.useEffect(() => {
    institutionService.getAllAdmin().then(setInstitutions).catch(console.error);
  }, []);

  const active = institutions.filter((i) => i.status === "ativo").length;
  const inactive = institutions.filter((i) => i.status === "inativo").length;
  const pending = institutions.filter((i) => !i.status || i.status === "pendente").map(inst => ({
    id: inst.uuid,
    institution_name: inst.nome,
    city: inst.endereco?.cidade,
    area_of_activity: inst.area_of_activity,
    created_at: inst.created_at || inst.data_cadastro || new Date().toISOString(),
    _original: inst
  }));
  const pendingReqs = pending.slice(0, 4);
  const recent = [...institutions].sort((a, b) => b.uuid ? b.uuid.localeCompare(a.uuid) : 0).slice(0, 5); // Fallback to uuid sort since we don't have created_at mapped yet
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite";
  const firstName = currentAdmin.name.split(" ")[0];
  const today = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" });

  const onReviewRequest = (r) => {
    // Navigate to request details or open drawer. 
    // The reference used a drawer state in App. For now, navigate to requests page.
    navigate('/admin/requests');
  };

  return (
    <>
      <Topbar title="Visão geral" sub="Resumo da plataforma e ações rápidas" kicker="Início" />
      <main className="content scroll">
        {/* ===== Masthead — greeting + the one thing that needs attention ===== */}
        <section className="dash-masthead">
          <div className="mast-main">
            <span className="mast-kicker">{I.grid({ size: 14 })} Painel · {today}</span>
            <h2 className="mast-title">{greet}, {firstName}.</h2>
            <p className="mast-sub">Bem-vinda de volta. Aqui está o panorama da plataforma e o que precisa da sua atenção hoje.</p>
            <div className="mast-actions">
              <Button variant="ghost" icon={I.plus} onClick={() => go("institutions/new")}>Nova instituição</Button>
              <button className="mast-link" onClick={() => go("institutions")}>Ver catálogo {I.chevRight({ size: 16 })}</button>
            </div>
          </div>

          <aside className={"mast-callout" + (pending.length === 0 ? " is-clear" : "")} onClick={() => go("requests")} role="button" tabIndex={0}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && go("requests")}>
            <span className="mast-callout-kick">{pending.length === 0 ? "Fila de análise" : "Aguardando análise"}</span>
            <div className="mast-callout-num">{pending.length === 0 ? "✓" : String(pending.length).padStart(2, "0")}</div>
            <div className="mast-callout-label">{pending.length === 0 ? "Tudo em dia! Nenhuma pendência." : (pending.length === 1 ? "solicitação para revisar" : "solicitações para revisar")}</div>
            {pending.length > 0 && <span className="mast-callout-cta">Analisar agora {I.arrowRight ? I.arrowRight({ size: 16 }) : I.chevRight({ size: 16 })}</span>}
          </aside>
        </section>

        {/* ===== Stat strip ===== */}
        <div className="stat-grid" style={{ marginBottom: 22 }}>
          <Stat icon={I.building} val={institutions.length} label="Instituições cadastradas" tone="blue" delta="+3 no mês" />
          <Stat icon={I.checkCircle} val={active} label="Ativas e visíveis" tone="green" />
          <Stat icon={I.eyeOff} val={inactive} label="Ocultas do catálogo" tone="slate" />
          <Stat icon={I.inbox} val={pending.length} label="Solicitações pendentes" tone="amber" />
        </div>

        {/* ===== Working area ===== */}
        <div className="dash-grid">
          {/* Pending queue — primary work surface */}
          <div className="card">
            <div className="card-head">
              <span className="head-badge">{I.inbox({ size: 16 })}</span>
              <div style={{ flex: 1 }}>
                <div className="card-title">Fila de análise</div>
                <div className="card-title-sub">Cadastros enviados pela comunidade aguardando sua revisão</div>
              </div>
              <Button variant="subtle" size="sm" iconR={I.chevRight} onClick={() => go("requests")}>Ver todas</Button>
            </div>
            {pendingReqs.length === 0 ? (
              <div className="queue-empty">
                <span className="queue-empty-ico">{I.checkCircle({ size: 26 })}</span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 15 }}>Fila vazia</div>
                  <div className="muted" style={{ fontSize: 13.5, marginTop: 2 }}>Você analisou tudo. Bom trabalho! 🎉</div>
                </div>
              </div>
            ) : (
              <ul className="req-list">
                {pendingReqs.map((r, idx) => (
                  <li key={r.id} className="req-item" onClick={() => onReviewRequest(r)}>
                    <span className="req-idx">{String(idx + 1).padStart(2, "0")}</span>
                    <span className="req-ico">{I.building({ size: 18 })}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="req-name">{r.institution_name}</div>
                      <div className="req-meta">{r.city} · {shortArea(r.area_of_activity)} · {fmtRel(r.created_at)}</div>
                    </div>
                    <span className="req-go">Analisar {I.chevRight({ size: 16 })}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Side column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div className="card card-pad qa-card">
              <div className="section-title" style={{ marginBottom: 16 }}>Atalhos</div>
              <div className="qa-grid">
                {QA_TILES.map((t) => (
                  <button key={t.id} className={"qa-tile " + t.tone} onClick={() => go(t.id)}>
                    <span className="qa-ico">{t.icon({ size: 19 })}</span>
                    <span className="qa-tile-label">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="card card-pad">
              <div className="row" style={{ marginBottom: 14, gap: 10 }}>
                <div className="section-title" style={{ margin: 0 }}>Equipe ativa</div>
                <div className="spacer" />
                <button className="linklike" style={{ fontSize: 12.5 }} onClick={() => go("users")}>Gerenciar</button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {admins.filter((a) => a.status === "ativo").slice(0, 4).map((a) => (
                  <div key={a.id} className="row">
                    <Avatar name={a.name} size="sm" />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 13.5 }}>{a.name}</div>
                      <div className="muted" style={{ fontSize: 12 }}>{a.role}</div>
                    </div>
                    {a.id === currentAdmin.id && <span className="you-tag" style={{
                      fontFamily: "var(--font-mono)", fontSize: 11, background: "var(--lav-soft)", color: "var(--accent-700)", padding: "2px 8px", borderRadius: 99, fontWeight: 700
                    }}>você</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ===== Recent institutions ===== */}
        <div className="card" style={{ marginTop: 18 }}>
          <div className="card-head">
            <span className="head-badge">{I.building({ size: 16 })}</span>
            <div style={{ flex: 1 }}>
              <div className="card-title">Adicionadas recentemente</div>
              <div className="card-title-sub">Últimos registros incluídos no catálogo</div>
            </div>
            <Button variant="subtle" size="sm" iconR={I.chevRight} onClick={() => go("institutions")}>Gerenciar</Button>
          </div>
          <div className="table-wrap" style={{ border: "none", borderRadius: 0, boxShadow: "none" }}>
            <table className="tbl">
              <thead><tr><th>Instituição</th><th>Localização</th><th>Área de atuação</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {recent.map((i) => (
                  <tr key={i.uuid} className="clickable" onClick={() => go(`institutions/${i.uuid}`)}>
                    <td><div className="row"><Avatar name={i.nome} size="sm" /><span className="cell-strong" title={i.nome}>{i.nome}</span></div></td>
                    <td className="muted">{i.endereco?.cidade} – {i.endereco?.estado}</td>
                    <td><Badge outline>{shortArea(i.area_of_activity || "")}</Badge></td>
                    <td><StatusPill value={i.status} /></td>
                    <td className="col-actions">{I.chevRight({ size: 18, color: "var(--ink-faint)" })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
}
