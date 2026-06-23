import React from 'react';
import { Outlet } from 'react-router-dom';
import { Nav } from '../public/Nav';
import { Footer } from '../public/Footer';

// Importa o CSS público que foi isolado
import '../../styles/public.css';

export function PublicLayout() {
  return (
    <div className="public-app-container" style={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}>
      <Nav />
      <Outlet />
      <Footer />
    </div>
  );
}
