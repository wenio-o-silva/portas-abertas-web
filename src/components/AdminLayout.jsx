import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Icons as I } from './Icons';
import { Avatar } from './UI';

  function BrandMark({ size = 40 }) {
    return (
      <span className="brand-mark" style={{ width: size, height: size }}>
        <img className="brand-logo" src="logo-portas.png" alt="" draggable="false" />
      </span>
    );
  }

  const NAV = [
    { id: "dashboard", label: "Visão geral", icon: I.grid },
    { id: "institutions", label: "Instituições", icon: I.building },
    { id: "requests", label: "Solicitações", icon: I.inbox, badgeKey: "pending" },
    { id: "users", label: "Usuários", icon: I.users },
  ];

  function Sidebar({ route, go, pendingCount, currentAdmin, onLogout }) {
    const active = route.name;
    return (
      <aside className="sidebar">
        <div className="brand">
          <BrandMark />
          <div>
            <div className="brand-name">Portas Abertas</div>
            <div className="brand-sub">Painel Admin</div>
          </div>
        </div>

        <nav className="nav" aria-label="Navegação principal">
          <div className="nav-label">Gestão</div>
          {NAV.map((n) => (
            <button key={n.id} className={"nav-item " + (active === n.id || active.startsWith(n.id) ? "active" : "")}
              onClick={() => go(n.id)} aria-current={active === n.id ? "page" : undefined}>
              {n.icon({ size: 19 })}
              <span>{n.label}</span>
              {n.badgeKey === "pending" && pendingCount > 0 && <span className="nav-count">{pendingCount}</span>}
            </button>
          ))}
        </nav>

        <div className="side-foot">
          <div className="profile">
            <Avatar name={currentAdmin.name} />
            <div className="profile-meta" style={{ flex: 1 }}>
              <div className="profile-name">{currentAdmin.name}</div>
              <div className="profile-mail">{currentAdmin.role}</div>
            </div>
            <button className="iconbtn" onClick={onLogout} aria-label="Encerrar sessão" title="Encerrar sessão">
              {I.logout({ size: 18 })}
            </button>
          </div>
        </div>
      </aside>
    );
  }

  function Spark({ size = 40, color = "var(--accent)" }) {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth="11" strokeLinecap="round" aria-hidden="true">
        <line x1="50" y1="6" x2="50" y2="94" /><line x1="6" y1="50" x2="94" y2="50" />
        <line x1="19" y1="19" x2="81" y2="81" /><line x1="81" y1="19" x2="19" y2="81" />
      </svg>
    );
  }

  function Topbar({ title, sub, kicker, actions }) {
    return (
      <header className="topbar">
        <div className="topbar-lead">
          {kicker && <span className="topbar-kicker">{kicker}</span>}
          <div className="page-title">{title}</div>
          {sub && <div className="page-sub">{sub}</div>}
        </div>
        {actions}
        <span className="topbar-spark"><Spark /></span>
      </header>
    );
  }

export { Sidebar, Topbar, BrandMark, Spark };

export function AdminLayout({ currentAdmin, onLogout, pendingCount = 0 }) {
  const navigate = useNavigate();
  const location = useLocation();

  const go = (routeId) => {
    let path = '/admin/dashboard';
    if (routeId === 'institutions') path = '/admin/institutions';
    if (routeId === 'requests') path = '/admin/requests';
    if (routeId === 'users') path = '/admin/users';
    navigate(path);
  };
  
  let routeName = 'dashboard';
  if (location.pathname.includes('/institutions')) routeName = 'institutions';
  if (location.pathname.includes('/requests')) routeName = 'requests';
  if (location.pathname.includes('/users')) routeName = 'users';

  return (
    <div className="app">
      <Sidebar 
        route={{ name: routeName }} 
        go={go} 
        pendingCount={pendingCount} 
        currentAdmin={currentAdmin} 
        onLogout={onLogout} 
      />
      <div className="main">
        <Outlet />
      </div>
    </div>
  );
}
