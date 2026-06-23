import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icons as I } from '../../../components/Icons';
import { Avatar, StatusPill, Button, SearchBox, Toggle, Badge, Empty } from '../../../components/UI';
import { INSTITUTIONS, shortArea } from '../../../mockData';

export const InstitutionsList = () => {
  const navigate = useNavigate();
  const [institutions, setInstitutions] = useState(INSTITUTIONS);
  
  const [q, setQ] = useState("");
  const [city, setCity] = useState("all");
  const [status, setStatus] = useState("all");

  const cities = useMemo(() => Array.from(new Set(institutions.map((i) => i.city))).sort(), [institutions]);

  const rows = useMemo(() => institutions.filter((i) => {
    const t = q.trim().toLowerCase();
    const matchQ = !t || [i.name, i.city, i.area_of_activity, ...(i.services || [])].join(" ").toLowerCase().includes(t);
    const matchCity = city === "all" || i.city === city;
    const matchStatus = status === "all" || i.status === status;
    return matchQ && matchCity && matchStatus;
  }), [institutions, q, city, status]);

  const counts = {
    all: institutions.length,
    ativo: institutions.filter((i) => i.status === "ativo").length,
    inativo: institutions.filter((i) => i.status === "inativo").length,
  };

  const onToggleStatus = (inst) => {
    const next = inst.status === "ativo" ? "inativo" : "ativo";
    setInstitutions((p) => p.map((i) => i.id === inst.id ? { ...i, status: next } : i));
  };

  const onDelete = (inst) => {
    if (window.confirm(`Excluir instituição "${inst.name}"?`)) {
      setInstitutions((p) => p.filter((i) => i.id !== inst.id));
    }
  };

  return (
    <div>
      <div className="seg-tabs">
        {[["all", "Todas"], ["ativo", "Ativas"], ["inativo", "Inativas"]].map(([v, l]) => (
          <button key={v} className={"seg-tab " + (status === v ? "on" : "")} onClick={() => setStatus(v)}>
            {l} <span className="seg-count">{counts[v]}</span>
          </button>
        ))}
      </div>

      <div className="toolbar">
        <SearchBox value={q} onChange={setQ} placeholder="Buscar por nome, cidade ou serviço…" style={{ maxWidth: 420 }} />
        <div className="select-wrap">
          {I.pin({ size: 16 })}
          <select className="select select-inline" value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="all">Todas as cidades</option>
            {cities.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="spacer" />
        <span className="muted" style={{ fontSize: 13.5 }}>{rows.length} de {institutions.length}</span>
        <Button variant="primary" icon={I.plus} onClick={() => navigate("/admin/institutions/new")}>Nova instituição</Button>
      </div>

      {rows.length === 0 ? (
        <div className="table-wrap">
          <Empty icon={I.building} title="Nenhuma instituição encontrada">
            Não há instituições que correspondam à busca ou aos filtros aplicados. Tente outros termos ou limpe os filtros.
          </Empty>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Instituição</th>
                <th>Localização</th>
                <th>Área de atuação</th>
                <th>Serviços</th>
                <th style={{ width: 150 }}>Visível no catálogo</th>
                <th className="col-actions">Ações</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((i) => (
                <tr key={i.id} className="clickable" onClick={() => navigate(`/admin/institutions/${i.id}`)}>
                  <td>
                    <div className="row">
                      <Avatar name={i.name} size="sm" />
                      <div className="cell-2">
                        <span className="cell-strong" title={i.name}>{i.name}</span>
                        <span className="cell-sub">{i.validated ? "✓ Validada" : "Não validada"} · #{String(i.id).padStart(3, "0")}</span>
                      </div>
                    </div>
                  </td>
                  <td><div className="cell-2"><span>{i.city} – {i.state}</span><span className="cell-sub">{i.neighborhood || "—"}</span></div></td>
                  <td><Badge outline>{shortArea(i.area_of_activity)}</Badge></td>
                  <td className="muted">{(i.services || []).length} serviço{(i.services || []).length === 1 ? "" : "s"}</td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <div className="row" style={{ gap: 9 }}>
                      <Toggle on={i.status === "ativo"} onChange={() => onToggleStatus(i)} label="Visibilidade" />
                      <StatusPill value={i.status} />
                    </div>
                  </td>
                  <td className="col-actions" onClick={(e) => e.stopPropagation()}>
                    <div className="row-actions">
                      <button className="iconbtn" title="Visualizar" onClick={() => navigate(`/admin/institutions/${i.id}`)}>{I.eye({ size: 18 })}</button>
                      <button className="iconbtn" title="Editar" onClick={() => navigate(`/admin/institutions/${i.id}/edit`)}>{I.edit({ size: 18 })}</button>
                      <button className="iconbtn danger" title="Excluir" onClick={() => onDelete(i)}>{I.trash({ size: 18 })}</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
