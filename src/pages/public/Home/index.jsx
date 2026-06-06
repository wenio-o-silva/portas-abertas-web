import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';

export const Home = () => {
  const { isAuthenticated, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    signOut();
    navigate('/admin/login');
  };

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Página Inicial Pública</h1>
      
      {isAuthenticated && (
        <button 
          onClick={handleLogout}
          style={{
            marginTop: '2rem',
            padding: '10px 20px',
            backgroundColor: '#FF6B6B',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '5px',
            fontSize: '1rem',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Sair (Logout)
        </button>
      )}
    </div>
  );
};