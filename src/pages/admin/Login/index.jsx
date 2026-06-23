import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Icons as I } from '../../../components/Icons';
import { Button, Field, Input } from '../../../components/UI';
import { BrandMark } from '../../../components/AdminLayout';
import { AuthContext } from '../../../contexts/AuthContext';

const ArrowR = I.arrowRight || I.chevRight;

const Sparkle = ({ c }) => (
  <svg viewBox="0 0 100 100" fill="none" stroke={c} strokeWidth="11" strokeLinecap="round">
    <line x1="50" y1="6" x2="50" y2="94" /><line x1="6" y1="50" x2="94" y2="50" />
    <line x1="19" y1="19" x2="81" y2="81" /><line x1="81" y1="19" x2="19" y2="81" />
  </svg>
);
const ArrowDoodle = ({ c }) => (
  <svg viewBox="0 0 140 70" fill="none" stroke={c} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 40 C 40 8, 80 8, 120 34" /><path d="M98 18 L126 32 L108 56" />
  </svg>
);

export function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const { signIn } = useContext(AuthContext);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr("");
    if (!email.trim() || !pass.trim()) { setErr("Preencha e-mail e senha para continuar."); return; }
    setLoading(true);

    try {
      await signIn(email.trim().toLowerCase(), pass);
      navigate('/admin/dashboard');
    } catch (error) {
      setErr("E-mail ou senha inválidos. Verifique e tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  const POINTS = [
    { ic: I.building, t: "Catálogo de instituições" },
    { ic: I.checkCircle, t: "Moderação de cadastros" },
    { ic: I.inbox, t: "Solicitações da comunidade" },
  ];

  return (
    <div className="login">
      {/* graphic layer */}
      <div className="login-deco" aria-hidden="true">
        <span className="d-sq" /><span className="d-circ" />
        <span className="d-star"><Sparkle c="#FFDF29" /></span>
        <span className="d-star2"><Sparkle c="#BE97EB" /></span>
        <span className="d-arrow"><ArrowDoodle c="#FFDF29" /></span>
      </div>

      {/* Poster panel */}
      <section className="login-art" aria-hidden="true">
        <div className="login-art-inner">
          <div className="poster-top">
            <span className="poster-logo"><img src="/logo-portas.png" alt="" draggable="false" /></span>
            <span className="poster-badge">Painel administrativo</span>
          </div>

          <h1 className="poster-title">
            <span className="pt-line">Portas</span>
            <span className="pt-line out">Abertas</span>
          </h1>

          <p className="poster-lead">Catálogo e gestão de instituições voltadas ao neurodesenvolvimento — norte do Paraná.</p>

          <ul className="poster-points">
            {POINTS.map((p, i) => (
              <li key={i}><span className="pp-ico">{p.ic({ size: 18 })}</span>{p.t}</li>
            ))}
          </ul>

          <div className="poster-foot"><span className="pf-tick">UTFPR</span> · Projeto de Extensão · 2026</div>
        </div>
      </section>

      {/* Form */}
      <div className="login-form-wrap">
        <Link to="/" style={{ position: 'absolute', top: '32px', left: '32px', display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#ffdf29', textDecoration: 'none', fontSize: '18px', fontWeight: 600, zIndex: 10 }}>
          {I.arrowLeft({ size: 16 })} Voltar para o início
        </Link>
        <form className="login-form" onSubmit={submit}>
          <span className="login-sticker">Acesso restrito</span>

          <div className="login-mobile-brand"><BrandMark size={48} /></div>

          <div className="login-eyebrow">{I.lock({ size: 14 })} Entrada da equipe</div>
          <h2>Entrar no painel</h2>
          <p className="login-lead">Use suas credenciais de administrador para acessar a gestão.</p>

          {err && (
            <div className="login-alert" role="alert">
              {I.alert({ size: 18 })}<span>{err}</span>
            </div>
          )}

          <Field label="E-mail" required>
            <Input type="email" value={email} icon={I.mail} autoComplete="username"
              onChange={(e) => setEmail(e.target.value)} placeholder="voce@portasabertas.org" />
          </Field>

          <Field label="Senha" required>
            <div className="input-icon">
              {I.lock({ size: 18 })}
              <input className="input" style={{ paddingLeft: 44, paddingRight: 46 }} type={show ? "text" : "password"}
                value={pass} autoComplete="current-password" onChange={(e) => setPass(e.target.value)} placeholder="••••••••" />
              <button type="button" className="pass-toggle" onClick={() => setShow(!show)} aria-label={show ? "Ocultar senha" : "Mostrar senha"}>
                {(show ? I.eyeOff : I.eye)({ size: 18 })}
              </button>
            </div>
          </Field>

          <div className="login-row">
            <label className="check-inline">
              <input type="checkbox" defaultChecked /> <span>Manter conectado</span>
            </label>
            <a href="#" className="linklike" onClick={(e) => e.preventDefault()}>Esqueci minha senha</a>
          </div>

          <Button variant="primary" type="submit" className="btn-block login-submit" iconR={ArrowR} disabled={loading}>
            {loading ? "Entrando…" : "Entrar no painel"}
          </Button>

          <div className="login-note">
            {I.shield({ size: 15 })}
            <span>Acesso restrito à equipe do projeto. Novos administradores são cadastrados internamente.</span>
          </div>
        </form>
      </div>
    </div>
  );
}