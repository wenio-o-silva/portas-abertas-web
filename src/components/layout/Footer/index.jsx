import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer style={styles.footer}>
        <div style={styles.container}>
            <div style={styles.topSection}>
                <div style={styles.logoContainer}>
                    <img 
                        src="/door_white_black.png" 
                        alt="Logo Portas Abertas" 
                        style={styles.logoImage} 
                    />
                </div>

                <div style={styles.linksContainer}>
                  <div style={styles.column}>
                      <h3 style={styles.columnTitle}>Plataforma</h3>
                      <Link to="/" style={styles.link}>Início</Link>
                      <Link to="/instituicoes" style={styles.link}>Buscar Instituições</Link>
                      <Link to="/cadastro" style={styles.link}>Sugerir Instituição</Link>
                      <Link to="/sobre-neurodivergencia" style={styles.link}>Sobre Neurodivergência</Link>
                  </div>

                  <div style={styles.column}>
                      <h3 style={styles.columnTitle}>Institucional</h3>
                      <Link to="/quem-somos" style={styles.link}>Quem Somos</Link>
                      <Link to="/admin/login" style={styles.link}>Área do Administrador</Link>
                      <Link to="/contato" style={styles.link}>UTFPR Campus Cornélio Procópio</Link>
                  </div>
                </div>
            </div>

            <div style={styles.bottomSection}>
                <p style={styles.copyright}>
                © 2026 Portas Abertas. Todos os direitos reservados.
                </p>
            </div>
        </div>
    </footer>
  );
};

const styles = {
  footer: {
    width: '100%',
    minHeight: 'clamp(250px, 21.82vw, 419px)',
    backgroundColor: '#D9D9D9',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    boxSizing: 'border-box'
  },
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 'clamp(2rem, 3.64vw, 70px)', 
    padding: 'clamp(2rem, 4vw, 4rem)',
    width: '100%',
    fontFamily: '"Montserrat", sans-serif',
    boxSizing: 'border-box'
  },
  topSection: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: 'clamp(2rem, 3.64vw, 70px)', 
    width: '100%'
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center'
  },
  logoImage: {
    width: 'clamp(50px, 5vw, 96px)', 
    height: 'auto' 
  },
  linksContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 'clamp(2rem, 3.64vw, 70px)' 
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    gap: 'clamp(0.5rem, 0.88vw, 17px)', 
    textAlign: 'left'
  },
  columnTitle: {
    color: '#000000',
    fontSize: '2rem', 
    fontFamily: '"Montserrat", sans-serif',
    fontWeight: '900',
    lineHeight: '1.5625rem',
    margin: '0',
    wordWrap: 'break-word'
  },
  link: {
    color: '#000000',
    textDecoration: 'none',
    fontSize: '1.25rem', 
    fontFamily: '"Montserrat", sans-serif',
    fontWeight: '500',
    lineHeight: '1.5625rem', 
    wordWrap: 'break-word',
    transition: 'opacity 0.2s ease-in-out'
  },
  bottomSection: {
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
    textAlign: 'center'
  },
  copyright: {
    color: '#000000',
    fontFamily: '"Montserrat", sans-serif',
    fontWeight: '700',
    fontSize: '1.25rem', 
    lineHeight: '1.5625rem',
    margin: '0'
  }
};