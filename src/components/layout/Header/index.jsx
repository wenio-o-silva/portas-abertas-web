import React from 'react';
import { Link } from 'react-router-dom';

export const Header = () => {
  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <div style={styles.logoContainer}>
          <img 
            src="/door_black_yellow.png" 
            alt="Ícone de Porta" 
            style={styles.logoImage} 
          />
          <img 
            src="/portas_abertas.png" 
            alt="PORTAS ABERTAS" 
            style={styles.logoText} 
          />
        </div>

        <nav style={styles.nav}>
          <Link to="/" style={styles.navLink}>Início</Link>
          <Link to="/instituicoes" style={styles.navLink}>Instituições</Link>
          <Link to="/quem-somos" style={styles.navLink}>Quem Somos</Link>
        </nav>

        <div style={styles.actionGroup}>
          <Link to="/admin/login" style={styles.adminLink}>
            Admin
          </Link>
          <Link to="/cadastro" style={styles.buttonLink}>
            <button style={styles.button}>
              <img 
                src="/arrow_icon_black.png" 
                alt="Seta" 
                style={styles.buttonIcon} 
              />
              <div style={styles.buttonText}>
                <span>Cadastrar uma</span>
                <span>Instituição</span>
              </div>
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
};

const styles = {
  header: {
    width: '100%',
    backgroundColor: '#1D1D1D',
    display: 'flex',
    justifyContent: 'center',
    boxSizing: 'border-box'
  },
  container: {
    width: '70%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 'clamp(15px, 1.3vw, 25px) clamp(20px, 2.34vw, 45px)',
    boxSizing: 'border-box'
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '60px'
  },
  logoImage: {
    height: 'clamp(50px, 5.41vw, 104px)',
    width: 'auto'
  },
  logoText: {
    height: 'clamp(25px, 2.6vw, 50px)',
    width: 'auto',
  },
  nav: {
    display: 'flex',
    gap: 'clamp(20px, 3.12vw, 60px)',
  },
  navLink: {
    color: '#FAF6FE',
    textDecoration: 'none',
    fontWeight: '700',
    fontSize: 'clamp(14px, 1.04vw, 20px)',
    fontFamily: '"Montserrat", sans-serif',
    transition: 'opacity 0.2s ease-in-out'
  },
  actionGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: 'clamp(15px, 2vw, 30px)'
  },
  adminLink: {
    color: '#FAF6FE',
    textDecoration: 'none',
    fontWeight: '700',
    fontSize: 'clamp(12px, 0.9vw, 16px)',
    fontFamily: '"Montserrat", sans-serif',
    border: '1px solid #FAF6FE',
    padding: 'clamp(6px, 0.5vw, 8px) clamp(12px, 1vw, 16px)',
    transition: 'all 0.2s ease-in-out',
  },
  buttonLink: {
    textDecoration: 'none',
  },
  button: {
    display: 'flex',
    alignItems: 'center',
    gap: 'clamp(6px, 0.52vw, 10px)',
    backgroundColor: '#FFDF29',
    border: '1px solid #000000',
    padding: 'clamp(8px, 0.52vw, 10px) clamp(12px, 1vw, 20px)',
    cursor: 'pointer',
    boxShadow: '3px 3px 0px #000000'
  },
  buttonIcon: {
    height: 'clamp(16px, 1.5vw, 24px)',
    width: 'auto'
  },
  buttonText: {
    display: 'flex',
    flexDirection: 'column',
    color: '#000000',
    fontWeight: '700',
    fontSize: 'clamp(12px, 1.04vw, 20px)',
    fontFamily: '"Montserrat", sans-serif',
    textAlign: 'left',
    lineHeight: 'clamp(14px, 0.93vw, 18px)'
  }
};