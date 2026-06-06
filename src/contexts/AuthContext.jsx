import React, { createContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

export const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('@PortasAbertas:token');
    if (storedToken) {
      setToken(storedToken);
    }
    setLoading(false);
  }, []);

  const signIn = async (email, password) => {
    try {
      const { token } = await authService.login(email, password);
      
      localStorage.setItem('@PortasAbertas:token', token);
      setToken(token);
    } catch (error) {
      console.error("Erro ao autenticar", error);
      throw error;
    }
  };

  const signOut = () => {
    localStorage.removeItem('@PortasAbertas:token');
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated: !!token, 
      token, 
      loading, 
      signIn, 
      signOut 
    }}>
      {children}
    </AuthContext.Provider>
  );
};