import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icons as I } from '../../../components/Icons';
import { Avatar, StatusPill, Button, SearchBox, Toggle, Badge } from '../../../components/UI';
import { ADMINS } from '../../../mockData';

function fmtRel(iso) {
  if (!iso) return "Nunca acessou";
  const d = new Date(iso), now = new Date("2026-06-05T12:00:00");
  const h = Math.round((now - d) / 36e5);
  if (h < 1) return "agora há pouco";
  if (h < 24) return `há ${h}h`;
  const days = Math.round(h / 24);
  return days === 1 ? "ontem" : `há ${days} dias`;
}

export const UsersList = () => {
  const navigate = useNavigate();
  const [admins, setAdmins] = useState(ADMINS);
  const [q, setQ] = useState("");
  
  const currentAdmin = admins[0];

  const rows = useMemo(() => admins.filter((a) => {
    const t = q.trim().toLowerCase();
    return !t || [a.name, a.email, a.role].join(" ").toLowerCase().includes(t);
  }), [admins, q]);

  const onToggleStatus = (a) => {
    if (a.id === currentAdmin.id) {
      alert("Você não pode desativar a própria conta.");
      return;
    }
    const next = a.status === "ativo" ? "inativo" : "ativo";
    setAdmins((p) => p.map((x) => x.id === a.id ? { ...x, status: next } : x));
  };

  return (
    <div>
      <div className="toolbar">
        <SearchBox value={q} onChange={setQ} placeholder="Buscar administrador por nome ou e-mail…" style={{ maxWidth: 420 }} />
        <div className="spacer" />
        <span className="muted" style={{ fontSize: 13.5 }}>{admins.filter((a) => a.status === "ativo").length} ativo(s)</span>
        <Button variant="primary" icon={I.plus} onClick={() => navigate("/admin/users/new")}>Novo administrador</Button>
      </div>

      <div className="table-wrap">
        <table className="tbl">
          <thead>
            <tr><th>Administrador</th><th>Perfil de acesso</th><th>Último acesso</th><th style={{ width: 130 }}>Status</th><th className="col-actions">Ações</th></tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.id} className="clickable" onClick={() => navigate(`/admin/users/${a.id}/edit`)}>
                <td>
                  <div className="row">
                    <Avatar name={a.name} />
                    <div className="cell-2">
                      <span className="row" style={{ gap: 7, minWidth: 0 }}>
                        <span className="cell-strong" title={a.name}>{a.name}</span>
                        {a.id === currentAdmin.id && <span className="you-tag">você</span>}
                      </span>
                      <span className="cell-sub">{a.email}</span>
                    </div>
                  </div>
                </td>
                <td><Badge tone={a.role === "Coordenação" ? "blue" : "slate"}>{a.role === "Coordenação" && I.shield({ size: 13 })}{a.role}</Badge></td>
                <td className="muted">{I.clock({ size: 14 })} <span style={{ verticalAlign: "middle" }}>{fmtRel(a.last_login_at)}</span></td>
                <td onClick={(e) => e.stopPropagation()}>
                  <div className="row" style={{ gap: 9 }}>
                    <Toggle on={a.status === "ativo"} onChange={() => onToggleStatus(a)} label="Status" />
                    <StatusPill value={a.status} />
                  </div>
                </td>
                <td className="col-actions" onClick={(e) => e.stopPropagation()}>
                  <div className="row-actions">
                    <button className="iconbtn" title="Editar" onClick={() => navigate(`/admin/users/${a.id}/edit`)}>{I.edit({ size: 18 })}</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card note-card" style={{ marginTop: 18, padding: "16px 18px" }}>
        {I.shield({ size: 17 })}
        <p>Apenas administradores autenticados podem cadastrar novos administradores (RN04). O e-mail deve ser único no sistema.</p>
      </div>
    </div>
  );
};
