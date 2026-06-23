import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icons as I } from '../Icons';

export function Nav() {
  const location = useLocation();
  const route = location.pathname;

  return (
    <header className="nav">
      <div className="nav-in">
        <Link className="brand" to="/" aria-label="Início">
          <span className="brand-txt">
            <span className="brand-name">Portas Abertas</span>
            <span className="brand-sub">  Catálogo de instituições</span>
          </span>
        </Link>
        <nav className="nav-links">
          <Link className="nav-link" to="/">Início</Link>
          <Link className="nav-link" to="/catalogo">Instituições</Link>
          <a className="nav-link" href="/#como-funciona" onClick={(e) => {
            if (route === '/') {
              e.preventDefault();
              const el = document.getElementById("como-funciona");
              const container = document.querySelector('.public-app-container');
              if (el) {
                if (container) {
                  container.scrollTo({ top: el.offsetTop - 82, behavior: "smooth" });
                } else {
                  window.scrollTo({ top: el.offsetTop - 82, behavior: "smooth" });
                }
              }
            }
          }}>Como funciona</a>
          <Link className="nav-cta" to="/cadastrar">{I.plus({ size: 17 })} Cadastrar instituição</Link>
        </nav>

        <div style={{ marginLeft: '32px', paddingLeft: '32px', borderLeft: '2px solid #e2e8f0', display: 'flex', alignItems: 'center' }}>
          <Link to="/admin/login" style={{ color: '#94a3b8', fontSize: '12px', fontWeight: 700, textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '6px' }}>
            {I.lock({ size: 14 })} Admin
          </Link>
        </div>
      </div>
    </header>
  );
}
