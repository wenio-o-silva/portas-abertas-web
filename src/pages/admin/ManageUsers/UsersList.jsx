import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icons as I } from '../../../components/Icons';
import { Avatar, StatusPill, Button, SearchBox, Toggle, Badge } from '../../../components/UI';

function fmtRel(iso) {
  if (!iso) return "Nunca acessou";
  const d = new Date(iso), now = new Date("2026-06-05T12:00:00");
  const h = Math.round((now - d) / 36e5);
  if (h < 1) return "agora há pouco";
  if (h < 24) return `há ${h}h`;
  const days = Math.round(h / 24);
  return days === 1 ? "ontem" : `há ${days} dias`;
}

export function UsersList({ admins, currentAdmin, onToggleStatus }) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const rows = useMemo(() => admins.filter((a) => {
    const t = q.trim().toLowerCase();
    return !t || [a.nome, a.email].join(" ").toLowerCase().includes(t);
  }), [admins, q]);

  return (
    <div>
      <div className="toolbar">
        <SearchBox value={q} onChange={setQ} placeholder="Buscar administrador por nome ou e-mail…" style={{ maxWidth: 420 }} />
        <div className="spacer" />
        <span className="muted" style={{ fontSize: 13.5 }}>{admins.length} ativo(s)</span>
        <Button variant="primary" icon={I.plus} onClick={() => navigate('new')}>Novo administrador</Button>
      </div>

      <div className="table-wrap">
        <table className="tbl">
          <thead>
            <tr><th>Administrador</th><th>Perfil de acesso</th><th>Último acesso</th><th style={{ width: 130 }}>Status</th><th className="col-actions">Ações</th></tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.uuid} className="clickable" onClick={() => navigate(`${a.uuid}/edit`)}>
                <td>
                  <div className="row">
                    <Avatar name={a.nome} />
                    <div className="cell-2">
                      <span className="row" style={{ gap: 7, minWidth: 0 }}>
                        <span className="cell-strong" title={a.nome}>{a.nome}</span>
                        {a.uuid === currentAdmin.id && <span className="you-tag" style={{
                          fontFamily: "var(--font-mono)", fontSize: 11, background: "var(--lav-soft)", color: "var(--accent-700)", padding: "2px 8px", borderRadius: 99, fontWeight: 700
                        }}>você</span>}
                      </span>
                      <span className="cell-sub">{a.email}</span>
                    </div>
                  </div>
                </td>
                <td><Badge tone="blue">{I.shield({ size: 13 })}Administrador</Badge></td>
                <td className="muted">{I.clock({ size: 14 })} <span style={{ verticalAlign: "middle" }}>{fmtRel()}</span></td>
                <td onClick={(e) => e.stopPropagation()}>
                  <div className="row" style={{ gap: 9 }}>
                    <Toggle on={a.status === "ativo"} onChange={() => onToggleStatus(a)} label="Status" />
                    <StatusPill value={a.status} />
                  </div>
                </td>
                <td className="col-actions" onClick={(e) => e.stopPropagation()}>
                  <div className="row-actions">
                    <button className="iconbtn" title="Editar" onClick={() => navigate(`${a.uuid}/edit`)}>{I.edit({ size: 18 })}</button>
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
}
