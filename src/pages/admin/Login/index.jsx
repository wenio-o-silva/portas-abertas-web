import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth'; 

import { Header } from '../../../components/layout/Header';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await signIn(email.trim(), password.trim());
      navigate('/');
    } catch (err) {
      console.error(err);
      setError('Credenciais inválidas. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.page}>
        <Header />
        
        <div style={styles.backButtonContainer}>
          <Link to="/" style={styles.backButton}>
            <img 
              src="/arrow_icon_white.png" 
              alt="Seta voltar" 
              style={styles.backIcon} 
            />
            <span style={styles.backButtonText}>Voltar para Área Pública</span>
          </Link>
        </div>

        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Acesso Administrativo</h2>

                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label htmlFor="email" style={styles.label}>E-mail Institucional:</label>
                        <input 
                            type="email" 
                            id="email" 
                            placeholder="Ex: portasabertas@alunos.utfpr.edu.br"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={styles.input}
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label htmlFor="password" style={styles.label}>Senha:</label>
                        <input 
                            type="password" 
                            id="password" 
                            placeholder="**********"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={styles.input}
                        />
                    </div>

                    {error && <p style={styles.errorText}>{error}</p>}

                    <button type="submit" disabled={isLoading} style={styles.button}>
                        {isLoading ? 'Entrando...' : 'Login'}
                    </button>
                </form>
            </div>
        </div>
    </div>
  );
};

const styles = {
  page: {
    backgroundColor: '#1D1D1D',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column'
  },
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    backgroundColor: '#1D1D1D',
    paddingBottom: 'clamp(2rem, 5vw, 4rem)'
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: 'clamp(15px, 1.04vw, 20px)',
    backgroundColor: 'rgba(255, 223, 41, 0.30)',
    border: '5px solid #FFDF29',
    borderRadius: '30px 0px 30px 0px',
    width: 'clamp(320px, 35.83vw, 688px)',
    minHeight: 'clamp(400px, 29.1vw, 559px)',
    boxSizing: 'border-box'
  },
  title: {
    color: '#FAF6FE',
    textAlign: 'center',
    fontSize: '41px', 
    fontFamily: '"Montserrat", sans-serif',
    fontWeight: '500',
    lineHeight: '41px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    wordWrap: 'break-word',
    width: '100%',
    height: 'clamp(64px, 6.6vw, 128px)',
    margin: '0 0 clamp(10px, 1.04vw, 20px) 0'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 'clamp(10px, 1.04vw, 20px)',
    width: '100%'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    width: 'clamp(280px, 28.43vw, 546px)',
    gap: '0.3rem'
  },
  label: {
    color: '#FAF6FE',
    fontFamily: '"Montserrat", sans-serif',
    fontWeight: '700',
    fontSize: '16px',
    lineHeight: '24px'
  },
  input: {
    width: '100%',
    height: 'clamp(44px, 3.43vw, 66px)',
    padding: 'clamp(10px, 0.78vw, 15px) clamp(15px, 1.56vw, 30px)',
    backgroundColor: '#D9D9D9',
    border: '1px solid #FAF6FE',
    fontSize: '1rem',
    fontFamily: '"Montserrat", sans-serif',
    fontWeight: '700',
    color: 'rgba(0, 0, 0, 0.60)',
    outline: 'none',
    boxSizing: 'border-box'
  },
  button: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: 'clamp(200px, 21.14vw, 406px)',
    height: 'clamp(44px, 3.43vw, 66px)',
    backgroundColor: '#FFDF29',
    color: '#000000',
    border: '1px solid #000000',
    fontSize: '1rem',
    fontFamily: '"Montserrat", sans-serif',
    fontWeight: '800',
    cursor: 'pointer',
    marginTop: '0.5rem',
    boxSizing: 'border-box'
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: '0.875rem',
    textAlign: 'center',
    margin: '0'
  },
  backButtonContainer: {
    width: '100%',
    display: 'flex',
    justifyContent: 'flex-start',
    paddingLeft: 'clamp(20px, 14.94vw, 287px)',
    paddingTop: 'clamp(20px, 2.23vw, 100px)',
    paddingBottom: 'clamp(10px, 1.04vw, 20px)',
    boxSizing: 'border-box'
  },
  backButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 'clamp(5px, 0.52vw, 10px)',
    padding: '10px',
    backgroundColor: 'rgba(255, 223, 41, 0.30)',
    border: '1px solid #FFDF29',
    boxShadow: '3px 3px 0px #FFDF29',
    textDecoration: 'none',
    cursor: 'pointer'
  },
  backIcon: {
    height: '1rem',
    width: 'auto'
  },
  backButtonText: {
    color: '#FAF6FE',
    fontSize: '1rem',
    fontFamily: '"Montserrat", sans-serif',
    fontWeight: '700',
    lineHeight: '1.5rem',
    margin: '0'
  }
};