export const SERVICES = [
  "Terapia ABA", "Fonoaudiologia", "Terapia Ocupacional", "Psicopedagogia",
  "Psicologia", "Fisioterapia", "Avaliação Diagnóstica", "Apoio Familiar",
  "Musicoterapia", "Inclusão Escolar", "Atendimento Educacional Especializado",
  "Equoterapia", "Grupo de Apoio", "Orientação Vocacional"
];

export const AREAS = [
  "Transtorno do Espectro Autista (TEA)",
  "TDAH",
  "Síndrome de Down",
  "Deficiência Intelectual",
  "Deficiência Múltipla",
  "Neurodesenvolvimento (geral)"
];

export const ADMINS = [];
export const INSTITUTIONS = [];
export const REQUESTS = [];

export const BR_STATES = ["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"];

// deterministic avatar color from a string
export const avatarColor = function (str) {
  const colors = ["#2f7d6b","#3b6fb0","#b07810","#7a5bb0","#c0492f","#2f8f6b","#a45a8f"];
  let h = 0; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return colors[h % colors.length];
};

export const initials = function (name) {
  const p = name.trim().split(/\s+/);
  return ((p[0]?.[0] || "") + (p[p.length - 1]?.[0] || "")).toUpperCase();
};

export const shortArea = function (area) {
  const map = {
    "Transtorno do Espectro Autista (TEA)": "Autismo (TEA)",
    "TDAH": "TDAH",
    "Síndrome de Down": "Síndrome de Down",
    "Deficiência Intelectual": "Def. Intelectual",
    "Deficiência Múltipla": "Def. Múltipla",
    "Neurodesenvolvimento (geral)": "Neurodesenv.",
  };
  return map[area] || area;
};
