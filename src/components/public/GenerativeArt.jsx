import React from 'react';
import { Icons as I } from '../Icons';

/* ---- area theming (palette-derived) ------------------------------------ */
export const AREA_THEME = {
  "Transtorno do Espectro Autista (TEA)": { bg: "#8c00ef", ink: "#ffffff", pop: "#ffdf29", icon: "puzzle", pat: "waves" },
  "TDAH":                                  { bg: "#ffdf29", ink: "#1c1500", pop: "#8c00ef", icon: "bolt",   pat: "rays"  },
  "Síndrome de Down":                      { bg: "#be97eb", ink: "#2e1850", pop: "#8c00ef", icon: "heart",  pat: "dots"  },
  "Deficiência Intelectual":               { bg: "#160d22", ink: "#ffffff", pop: "#ffdf29", icon: "brain",  pat: "grid"  },
  "Deficiência Múltipla":                  { bg: "#6200a8", ink: "#ffffff", pop: "#be97eb", icon: "hands",  pat: "arcs"  },
  "Neurodesenvolvimento (geral)":          { bg: "#be97eb", ink: "#2e1850", pop: "#ffdf29", icon: "sprout", pat: "blocks"},
};
export const themeFor = (a) => AREA_THEME[a] || AREA_THEME["Neurodesenvolvimento (geral)"];

export const shortArea = (a) => {
  if (a === "Transtorno do Espectro Autista (TEA)") return "TEA";
  if (a === "Síndrome de Down") return "Down";
  if (a === "Deficiência Intelectual") return "Def. Intelectual";
  if (a === "Deficiência Múltipla") return "Def. Múltipla";
  if (a === "Neurodesenvolvimento (geral)") return "Geral";
  return a;
};

/* extra glyphs not in the base icon set (geometric) */
export const GLYPH = {
  puzzle: "M9 4h6v3a2 2 0 1 0 4 0V4h1v6h-3a2 2 0 1 0 0 4h3v6h-6v-3a2 2 0 1 0-4 0v3H4v-6h3a2 2 0 1 0 0-4H4V4h5z",
  bolt:   "M13 2 4 14h6l-1 8 9-12h-6l1-8z",
  heart:  "M12 21s-7-4.6-9.2-9C1.3 9 2.6 5 6 5c2 0 3.2 1.2 4 2.4C10.8 6.2 12 5 14 5c3.4 0 4.7 4 3.2 7-2.2 4.4-9.2 9-9.2 9z",
  brain:  "M9 3a3 3 0 0 0-3 3 3 3 0 0 0-1 5.8V15a3 3 0 0 0 4 2.8V21M15 3a3 3 0 0 1 3 3 3 3 0 0 1 1 5.8V15a3 3 0 0 1-4 2.8V21M12 6v12",
  hands:  "M6 11V6a1.5 1.5 0 0 1 3 0v4M9 10V4.5a1.5 1.5 0 0 1 3 0V10M12 10V5.5a1.5 1.5 0 0 1 3 0V11M15 11V7a1.5 1.5 0 0 1 3 0v7a6 6 0 0 1-6 6h-1.5a5 5 0 0 1-3.6-1.6L4 15.5a1.6 1.6 0 0 1 2.3-2.2L8 15",
  sprout: "M12 21V9M12 9C12 6 9.5 4 6 4c0 3.5 2.5 5 6 5zM12 11c0-2.5 2.2-4.5 5.5-4.5C17.5 9.6 15.3 11 12 11z",
};

export function Glyph({ name, size = 26, color = "currentColor", sw = 2 }) {
  const d = GLYPH[name];
  if (!d) { const fn = I[name] || I.building; return fn({ size, color, sw }); }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/* ---- generative cover art (geometric, per-area pattern) ---------------- */
export function CoverArt({ inst, big }) {
  // Use um ID numérico a partir do UUID ou string genérica se não houver ID
  let seedNum = 1;
  if (inst.uuid) {
    const chars = inst.uuid.split('');
    seedNum = chars.reduce((acc, c) => acc + c.charCodeAt(0), 0);
  } else if (inst.id) {
    seedNum = Number(inst.id) || 1;
  }
  
  // Garantir que area_of_activity tenha valor
  const area = (inst.servicos && inst.servicos.length > 0) ? inst.servicos[0] : "Neurodesenvolvimento (geral)";
  const t = themeFor(area);
  
  const fade = (hex, a) => {
    const h = hex.replace("#", ""); const n = parseInt(h.length === 3 ? h.split("").map(c=>c+c).join("") : h, 16);
    return `rgba(${(n>>16)&255},${(n>>8)&255},${n&255},${a})`;
  };
  const pop = t.pop, ink = t.ink;
  const layers = [];
  
  if (t.pat === "waves") {
    layers.push(<path key="w1" d="M-20 130 Q 100 70 220 130 T 460 130 V 220 H -20 Z" fill={fade(pop,.9)} stroke={ink} strokeWidth="3" />);
    layers.push(<path key="w2" d="M-20 160 Q 100 110 220 160 T 460 160 V 220 H -20 Z" fill={fade("#ffffff",.18)} stroke="none" />);
    layers.push(<circle key="c" cx="320" cy="56" r="34" fill="none" stroke={pop} strokeWidth="8" />);
  } else if (t.pat === "rays") {
    for (let i=0;i<7;i++) layers.push(<rect key={"r"+i} x={-30+i*64} y="-40" width="26" height="320" transform={`rotate(20 ${i*64} 100)`} fill={i%2?fade(ink,.10):fade(pop,.55)} />);
    layers.push(<circle key="cc" cx="64" cy="60" r="30" fill={pop} stroke={ink} strokeWidth="3" />);
  } else if (t.pat === "dots") {
    for (let i=0;i<5;i++) for (let j=0;j<3;j++) layers.push(<circle key={`d${i}${j}`} cx={40+i*78} cy={40+j*70} r={(i+j)%2?15:9} fill={(i+j)%2?fade(pop,.85):fade("#fff",.5)} stroke={ink} strokeWidth="2.5" />);
  } else if (t.pat === "grid") {
    for (let i=0;i<6;i++) layers.push(<line key={"gx"+i} x1={i*72} y1="0" x2={i*72} y2="240" stroke={fade("#fff",.12)} strokeWidth="2" />);
    for (let i=0;i<4;i++) layers.push(<line key={"gy"+i} x1="0" y1={i*60} x2="440" y2={i*60} stroke={fade("#fff",.12)} strokeWidth="2" />);
    layers.push(<rect key="sq" x="280" y="40" width="92" height="92" rx="18" transform="rotate(12 326 86)" fill={pop} stroke={ink} strokeWidth="3" />);
    layers.push(<circle key="cg" cx="90" cy="150" r="40" fill="none" stroke={pop} strokeWidth="8" />);
  } else if (t.pat === "arcs") {
    layers.push(<path key="a1" d="M-40 220 A 200 200 0 0 1 360 220" fill="none" stroke={fade(pop,.8)} strokeWidth="26" />);
    layers.push(<path key="a2" d="M40 220 A 150 150 0 0 1 340 220" fill="none" stroke={fade("#fff",.22)} strokeWidth="18" />);
    layers.push(<circle key="ca" cx="330" cy="56" r="26" fill={pop} stroke={ink} strokeWidth="3" />);
  } else {
    layers.push(<rect key="b1" x="250" y="-20" width="130" height="130" rx="22" transform="rotate(14 315 45)" fill={fade(pop,.9)} stroke={ink} strokeWidth="3" />);
    layers.push(<rect key="b2" x="-30" y="120" width="150" height="150" rx="24" fill={fade("#fff",.2)} />);
    layers.push(<circle key="b3" cx="150" cy="60" r="22" fill="none" stroke={pop} strokeWidth="7" />);
  }
  return (
    <svg viewBox="0 0 440 200" preserveAspectRatio="xMidYMid slice" style={{ background: t.bg }} aria-hidden="true">
      {layers}
      <g transform={`translate(${big ? 150 : 150} ${big ? 58 : 56})`} opacity="0.96">
        <g transform={`scale(${big ? 4 : 3.3})`}>
          <Glyph name={t.icon} size={24} color={ink} sw={1.7} />
        </g>
      </g>
    </svg>
  );
}

export function Sparkle({ c = "#ffdf29" }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke={c} strokeWidth="11" strokeLinecap="round">
      <line x1="50" y1="6" x2="50" y2="94" /><line x1="6" y1="50" x2="94" y2="50" />
      <line x1="19" y1="19" x2="81" y2="81" /><line x1="81" y1="19" x2="19" y2="81" />
    </svg>
  );
}

export function MapArt({ seed }) {
  const lines = [];
  for (let i = 0; i < 5; i++) lines.push(<line key={"h"+i} x1="0" y1={20+i*28} x2="440" y2={20+i*28} stroke="#160d22" strokeWidth="2" opacity="0.18" />);
  for (let i = 0; i < 8; i++) lines.push(<line key={"v"+i} x1={20+i*56} y1="0" x2={20+i*56} y2="160" stroke="#160d22" strokeWidth="2" opacity="0.18" />);
  return (
    <svg viewBox="0 0 440 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {lines}
      <path d="M0 96 L160 96 L160 40 L300 40 L300 120 L440 120" fill="none" stroke="#8c00ef" strokeWidth="6" opacity="0.55" />
      <path d="M60 0 L60 70 L240 70 L240 160" fill="none" stroke="#ffdf29" strokeWidth="7" opacity="0.7" />
    </svg>
  );
}

// Helpers compartilhados
export const cityRegion = (inst) => {
  if (inst.endereco && inst.endereco.cidade && inst.endereco.estado) {
    return `${inst.endereco.cidade} – ${inst.endereco.estado}`;
  }
  return "Norte do PR";
};

export const fullAddr = (inst) => {
  if (!inst.endereco) return "Endereço não informado";
  const e = inst.endereco;
  return [
    e.logradouro && `${e.logradouro}, ${e.numero || "s/n"}`, 
    e.bairro, 
    e.cidade && e.estado ? `${e.cidade} – ${e.estado}` : null, 
    e.cep && `CEP ${e.cep}`
  ].filter(Boolean).join(" · ");
};
