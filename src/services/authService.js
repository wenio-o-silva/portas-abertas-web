import { api } from './api';

export const authService = {
  login: async (email, password) => {
    const response = await api.post('/login', { email, senha: password });
    
    return response.data; 
  }
};