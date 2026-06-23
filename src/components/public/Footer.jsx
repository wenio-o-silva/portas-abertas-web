import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icons as I } from '../Icons';

export function Footer({ count = 0, cities = 0 }) {
  const location = useLocation();
  const route = location.pathname;
  
  const cols = [
    { h: "Plataforma", links: [["Início", "/"], ["Instituições", "/catalogo"], ["Como funciona", "/#como-funciona"], ["Cadastrar", "/cadastrar"]] },
    { h: "Institucional", links: [["Sobre o projeto", "#"], ["UTFPR — Extensão", "#"], ["Privacidade", "#"], ["Termos de uso", "#"]] },
  ];

  return (
    <footer className="foot">
      <div className="foot-in">
        <div className="foot-brand">
          <div className="foot-brand-row">
            <span className="brand-mark"><img src="/logo-portas.png" alt="" draggable="false" /></span>
            <div>
              <div className="foot-name">Portas Abertas</div>
              <div className="foot-sub">{count} instituições · {cities} cidades</div>
            </div>
          </div>
          <p className="foot-blurb">Catálogo colaborativo de instituições voltadas ao neurodesenvolvimento no norte do Paraná.</p>
        </div>
        {cols.map((c) => (
          <div className="foot-col" key={c.h}>
            <h5>{c.h}</h5>
            <ul>
              {c.links.map(([t, r]) => (
                <li key={t}>
                  {r.startsWith('/') ? 
                    <Link to={r}>{t}</Link> : 
                    <a href={r} onClick={r === '#' ? (e)=>e.preventDefault() : undefined}>{t}</a>
                  }
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="foot-col">
          <h5>Contato</h5>
          <ul>
            <li><a href="#" onClick={(e)=>e.preventDefault()}>{I.mail({ size: 14 })} ola@portasabertas.org</a></li>
            <li><a href="#" onClick={(e)=>e.preventDefault()}>{I.phone({ size: 14 })} (43) 99999-0000</a></li>
            <li><a href="#" onClick={(e)=>e.preventDefault()}>{I.pin({ size: 14 })} Cornélio Procópio – PR</a></li>
          </ul>
        </div>
      </div>
      <div className="foot-legal">
        <span>© 2026 Portas Abertas</span>
        <span>UTFPR · Projeto de Extensão · <b>2026</b></span>
      </div>
    </footer>
  );
}
