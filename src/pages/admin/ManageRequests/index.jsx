import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { institutionService } from '../../../services/institutionService';
import { Icons as I } from '../../../components/Icons';
import { Avatar, StatusPill, Button, SearchBox, Badge, Empty, Drawer, Field, Textarea } from '../../../components/UI';
import { Topbar } from '../../../components/AdminLayout';

function fmtDateTime(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" }) + " · " +
    d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

function RequestDrawer({ req, admins, onClose, onApprove, onReject }) {
  const [mode, setMode] = useState(null); // null | 'reject'
  const [notes, setNotes] = useState("");
  const reviewer = admins.find((a) => a.id === req.reviewed_by);
  const isPending = req.status === "pendente";
  const addr = [req.street && `${req.street}, ${req.number || "s/n"}`, req.neighborhood, [req.city, req.state].filter(Boolean).join(" – "), req.cep].filter(Boolean).join(" · ");

  function field(label, val) {
    return (
      <div className="drw-field"><div className="drw-label">{label}</div><div className="drw-val">{val || <span className="muted">Não informado</span>}</div></div>
    );
  }

  return (
    <Drawer onClose={onClose}>
      <div className="drawer-head">
        <div className="row" style={{ gap: 12, minWidth: 0 }}>
          <span className="req-ico" style={{ background: "var(--amber-soft)", color: "var(--amber-ink)" }}>{I.building({ size: 18 })}</span>
          <div style={{ minWidth: 0 }}>
            <div className="drawer-title">{req.institution_name}</div>
            <div className="muted" style={{ fontSize: 12.5 }}>Solicitação #{req.id} · {fmtDateTime(req.created_at)}</div>
          </div>
        </div>
        <button className="iconbtn" onClick={onClose} aria-label="Fechar">{I.x({ size: 20 })}</button>
      </div>

      <div className="drawer-body scroll">
        <div className="row" style={{ gap: 8, marginBottom: 18 }}>
          <StatusPill value={req.status} />
          <Badge outline>{req.area_of_activity}</Badge>
        </div>

        {!isPending && (
          <div className={"banner-info"} style={{ background: req.status === "aprovada" ? "var(--green-soft)" : "var(--red-soft)", color: req.status === "aprovada" ? "var(--green-ink)" : "var(--red-ink)", marginBottom: 18 }}>
            {(req.status === "aprovada" ? I.checkCircle : I.xCircle)({ size: 18 })}
            <span>{req.status === "aprovada" ? "Aprovada" : "Rejeitada"} por {reviewer ? reviewer.name : "administrador"} em {fmtDateTime(req.reviewed_at)}.{req.review_notes ? ` “${req.review_notes}”` : ""}</span>
          </div>
        )}

        <div className="drw-section">Dados da instituição</div>
        {field("Descrição", req.description)}
        {field("Serviços informados", req.requested_services)}

        <div className="drw-section">Contato</div>
        <div className="drw-2col">
          {field("Responsável", req.responsible_name)}
          {field("Telefone", req.phone)}
          {field("E-mail", req.email)}
          {field("Cidade", req.city ? `${req.city} – ${req.state}` : "")}
        </div>
        {field("Endereço", addr)}

        {isPending && mode === "reject" && (
          <div className="reject-box">
            <Field label="Motivo da rejeição" hint="Registrado no histórico da solicitação (review_notes).">
              <Textarea value={notes} rows={3} autoFocus onChange={(e) => setNotes(e.target.value)} placeholder="Ex.: Fora do escopo da plataforma…" />
            </Field>
          </div>
        )}
      </div>

      {isPending && (
        <div className="drawer-foot">
          {mode === "reject" ? (
            <>
              <Button variant="ghost" onClick={() => setMode(null)}>Voltar</Button>
              <div className="spacer" />
              <Button variant="danger" icon={I.x} onClick={() => onReject(req, notes)}>Confirmar rejeição</Button>
            </>
          ) : (
            <>
              <Button variant="danger-ghost" icon={I.x} onClick={() => setMode("reject")}>Rejeitar</Button>
              <div className="spacer" />
              <Button variant="primary" icon={I.check} onClick={() => onApprove(req)}>Aprovar e cadastrar</Button>
            </>
          )}
        </div>
      )}
    </Drawer>
  );
}

export function ManageRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReq, setSelectedReq] = useState(null);
  const admins = [];
  const currentAdmin = { id: 1, name: "Admin" };
  const navigate = useNavigate();

  const [q, setQ] = useState("");
  const [status, setStatus] = useState("pendente");

  async function fetchRequests() {
    setLoading(true);
    try {
      const data = await institutionService.getAllAdmin();
      const mapped = data.map(inst => {
        let mappedStatus = inst.status || "pendente";
        if (inst.status === "ativo") mappedStatus = "aprovada";
        if (inst.status === "inativo") mappedStatus = "rejeitada";

        return {
          id: inst.uuid,
          institution_name: inst.nome,
          status: mappedStatus,
          area_of_activity: inst.area_of_activity || "Não informada",
        description: inst.descricao,
        requested_services: (inst.servicos || []).join(", "),
        responsible_name: "Contato",
        phone: inst.contato?.telefone,
        email: inst.contato?.email,
        city: inst.endereco?.cidade,
        state: inst.endereco?.estado,
        street: inst.endereco?.logradouro,
        number: inst.endereco?.numero,
        neighborhood: inst.endereco?.bairro,
        cep: inst.endereco?.cep,
        created_at: inst.data_cadastro || inst.created_at || new Date().toISOString(),
        reviewed_at: inst.reviewed_at,
        reviewed_by: inst.reviewed_by,
        review_notes: inst.review_notes,
        _original: inst
        };
      });
      setRequests(mapped);
    } catch (e) {
      console.error(e);
      alert('Erro ao carregar solicitações');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchRequests();
  }, []);

  const counts = {
    pendente: requests.filter((r) => r.status === "pendente").length,
    aprovada: requests.filter((r) => r.status === "aprovada").length,
    rejeitada: requests.filter((r) => r.status === "rejeitada").length,
    all: requests.length,
  };
  
  const rows = useMemo(() => requests.filter((r) => {
    const t = q.trim().toLowerCase();
    const matchQ = !t || [r.institution_name, r.city, r.responsible_name, r.area_of_activity].join(" ").toLowerCase().includes(t);
    const matchS = status === "all" || r.status === status;
    return matchQ && matchS;
  }).sort((a, b) => b.created_at.localeCompare(a.created_at)), [requests, q, status]);

  async function handleApprove(req) {
    try {
      await institutionService.update(req.id, { status: "ativo" });
      setRequests(p => p.map(r => r.id === req.id ? { ...r, status: "aprovada", reviewed_by: currentAdmin.id, reviewed_at: new Date().toISOString() } : r));
      setSelectedReq(null);
      navigate('/admin/requests');
    } catch (e) {
      console.error(e);
      alert("Erro ao aprovar");
    }
  }

  async function handleReject(req, notes) {
    try {
      await institutionService.update(req.id, { status: "inativo", review_notes: notes });
      setRequests(p => p.map(r => r.id === req.id ? { ...r, status: "rejeitada", reviewed_by: currentAdmin.id, reviewed_at: new Date().toISOString(), review_notes: notes } : r));
      setSelectedReq(null);
    } catch (e) {
      console.error(e);
      alert("Erro ao rejeitar");
    }
  }

  return (
    <>
      <Topbar title="Solicitações" sub="Análise de cadastros enviados pela comunidade" kicker="Comunidade" />
      <main className="content scroll">
        <div>
          <div className="seg-tabs">
            {[["pendente", "Pendentes"], ["aprovada", "Aprovadas"], ["rejeitada", "Rejeitadas"], ["all", "Todas"]].map(([v, l]) => (
              <button key={v} className={"seg-tab " + (status === v ? "on" : "")} onClick={() => setStatus(v)}>
                {l} <span className="seg-count">{counts[v]}</span>
              </button>
            ))}
          </div>

          <div className="toolbar">
            <SearchBox value={q} onChange={setQ} placeholder="Buscar por instituição, responsável ou cidade…" style={{ maxWidth: 420 }} />
            <div className="spacer" />
            <span className="muted" style={{ fontSize: 13.5 }}>{rows.length} solicitação(ões)</span>
          </div>

          {rows.length === 0 ? (
            <div className="table-wrap">
              <Empty icon={I.inbox} title={status === "pendente" ? "Nenhuma solicitação pendente" : "Nada por aqui"}>
                {status === "pendente" ? "A fila de análise está vazia. Novas solicitações enviadas pela comunidade aparecerão aqui." : "Não há solicitações que correspondam a este filtro."}
              </Empty>
            </div>
          ) : (
            <div className="table-wrap">
              <table className="tbl">
                <thead>
                  <tr><th>Instituição solicitante</th><th>Responsável</th><th>Localização</th><th>Enviada em</th><th>Status</th><th className="col-actions">Ação</th></tr>
                </thead>
                <tbody>
                  {rows.map((r) => {
                    const rev = admins.find((a) => a.id === r.reviewed_by);
                    return (
                      <tr key={r.id} className="clickable" onClick={() => setSelectedReq(r)}>
                        <td>
                          <div className="row">
                            <span className="req-ico" style={{ width: 34, height: 34, background: r.status === "pendente" ? "var(--amber-soft)" : "var(--sunken)", color: r.status === "pendente" ? "var(--amber-ink)" : "var(--ink-soft)" }}>{I.building({ size: 17 })}</span>
                            <div className="cell-2"><span className="cell-strong" title={r.institution_name}>{r.institution_name}</span><span className="cell-sub">{r.area_of_activity}</span></div>
                          </div>
                        </td>
                        <td><div className="cell-2"><span>{r.responsible_name || "—"}</span><span className="cell-sub">{r.email || "sem e-mail"}</span></div></td>
                        <td className="muted">{r.city || "—"}{r.state ? ` – ${r.state}` : ""}</td>
                        <td className="muted" style={{ fontSize: 13 }}>{fmtDateTime(r.created_at)}</td>
                        <td><StatusPill value={r.status} />{rev && <div className="cell-sub" style={{ marginTop: 3 }}>por {rev.name.split(" ")[0]}</div>}</td>
                        <td className="col-actions">
                          {r.status === "pendente"
                            ? <Button variant="primary" size="sm" onClick={(e) => { e.stopPropagation(); setSelectedReq(r); }}>Analisar</Button>
                            : <button className="iconbtn" onClick={(e) => { e.stopPropagation(); setSelectedReq(r); }} title="Ver">{I.eye({ size: 18 })}</button>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {selectedReq && (
          <RequestDrawer 
            req={selectedReq} 
            admins={admins} 
            onClose={() => setSelectedReq(null)} 
            onApprove={handleApprove} 
            onReject={handleReject} 
          />
        )}
      </main>
    </>
  );
}
