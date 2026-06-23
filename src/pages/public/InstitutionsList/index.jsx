import React, { useState, useEffect, useMemo } from 'react';
import { Icons as I } from '../../../components/Icons';
import { Card } from '../../../components/public/Card';
import { Sparkle, themeFor, shortArea } from '../../../components/public/GenerativeArt';
import { institutionService } from '../../../services/institutionService';

export const InstitutionsList = () => {
  const [visible, setVisible] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [area, setArea] = useState("Todas");

  useEffect(() => {
    const fetchInstitutions = async () => {
      try {
        const data = await institutionService.getAllPublic();
        setVisible(data);
      } catch (error) {
        console.error("Erro ao carregar catálogo:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInstitutions();
  }, []);

  const areas = useMemo(() => {
    const allAreas = visible.flatMap(x => x.servicos || []);
    return ["Todas", ...Array.from(new Set(allAreas))];
  }, [visible]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return visible.filter((x) => {
      // Filtragem por área
      const xArea = (x.servicos && x.servicos.length > 0) ? x.servicos[0] : "Neurodesenvolvimento (geral)";
      if (area !== "Todas" && !x.servicos?.includes(area) && xArea !== area) return false;
      
      // Filtragem texto
      if (!needle) return true;
      const city = x.endereco?.cidade || "";
      const searchStr = (x.nome + " " + city + " " + (x.servicos || []).join(" ") + " " + x.descricao).toLowerCase();
      return searchStr.includes(needle);
    });
  }, [visible, q, area]);

  const cities = new Set(visible.map((x) => x.endereco?.cidade).filter(Boolean));

  return (
    <>
      <section className="hero">
        <div className="hero-deco" aria-hidden="true">
          <span className="hd-sq" /><span className="hd-circ" />
          <span className="hd-star"><Sparkle /></span>
        </div>
        <div className="hero-in">
          <span className="hero-badge">{I.pin({ size: 14 })} Norte do Paraná</span>
          <h1>Encontre <span className="out">apoio</span> perto de você</h1>
          <p className="hero-lead">Um catálogo acolhedor de instituições, clínicas e coletivos que cuidam do neurodesenvolvimento — reunidos em um só lugar, fáceis de encontrar.</p>
          <div className="hero-stats">
            <span className="hero-chip"><span className="hc-ico">{I.building({ size: 16 })}</span> <b>{visible.length}</b> instituições</span>
            <span className="hero-chip"><span className="hc-ico">{I.pin({ size: 16 })}</span> <b>{cities.size}</b> cidades</span>
            <span className="hero-chip"><span className="hc-ico">{I.checkCircle({ size: 16 })}</span> Validadas pela equipe</span>
          </div>
        </div>
      </section>

      <div className="toolbar">
        <div className="toolbar-card reveal">
          <div className="search">
            {I.search({ size: 22 })}
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Busque por nome, cidade ou tipo de atendimento…" aria-label="Buscar instituições" />
          </div>
          <div className="filters">
            <span className="filters-label">Área</span>
            {areas.map((a) => (
              <button key={a} className={"fchip" + (area === a ? " on" : "")} onClick={() => setArea(a)}>
                {a !== "Todas" && <span className="fc-dot" style={{ background: themeFor(a).bg }} />}
                {a === "Todas" ? "Todas" : shortArea(a)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="wrap">
        <div className="results-head">
          <div className="results-count"><b>{filtered.length}</b> {filtered.length === 1 ? "instituição encontrada" : "instituições encontradas"}</div>
          <div className="results-sort">Ordenado por relevância</div>
        </div>

        <div className="cat-grid">
          {loading && <div className="empty"><h3>Carregando...</h3></div>}
          {!loading && filtered.length === 0 && (
            <div className="empty">
              <div className="empty-ico">{I.search({ size: 32 })}</div>
              <h3>Nada por aqui ainda</h3>
              <p>Não encontramos instituições com esses filtros. Tente outra busca ou limpe os filtros.</p>
            </div>
          )}
          {!loading && filtered.map((inst) => <Card key={inst.uuid || inst.id} inst={inst} />)}
        </div>
      </main>
    </>
  );
};
