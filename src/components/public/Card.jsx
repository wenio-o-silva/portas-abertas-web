import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Icons as I } from '../Icons';
import { CoverArt, themeFor, Glyph, shortArea, cityRegion } from './GenerativeArt';

export function Card({ inst }) {
  const navigate = useNavigate();
  // Se não houver servicos configurados, pegamos do payload API (servicos). O mock usa area_of_activity e services
  const area = (inst.servicos && inst.servicos.length > 0) ? inst.servicos[0] : "Neurodesenvolvimento (geral)";
  const t = themeFor(area);
  const services = inst.servicos || [];
  
  return (
    <article className="cat-card">
      <div className="cover">
        <CoverArt inst={inst} />
        <span className="cover-chip" style={{ background: t.bg, color: t.ink }}>
          <Glyph name={t.icon} size={18} sw={2} />
        </span>
      </div>
      <div className="cat-body">
        <span className="cat-area">
          <span className="ca-dot" style={{ background: t.bg }} />
          {shortArea(area)}
        </span>
        <h3 className="cat-name">{inst.nome}</h3>
        <span className="cat-loc">{I.pin({ size: 14 })} {cityRegion(inst)}</span>
        <p className="cat-desc">{inst.descricao}</p>
        {services.length > 0 && (
          <div className="cat-tags">
            {services.slice(0, 3).map((s) => <span className="mini-tag" key={s}>{s}</span>)}
            {services.length > 3 && <span className="mini-tag more">+{services.length - 3}</span>}
          </div>
        )}
        <div className="cat-foot">
          <button className="btn-more" onClick={() => navigate("/inst/" + inst.uuid)}>
            Saiba mais {I.chevRight ? I.chevRight({ size: 17 }) : ">"}
          </button>
        </div>
      </div>
    </article>
  );
}
