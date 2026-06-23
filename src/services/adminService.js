import { api } from './api';

export const adminService = {
  // Busca a lista de usuários administradores da API
  getAll: async () => {
    const response = await api.get('/admin/usuarios');
    return response.data;
  },

  // Cadastra um novo administrador
  create: async (data) => {
    const response = await api.post('/admin/usuarios', data);
    return response.data;
  },

  // Atualiza um administrador existente
  update: async (data) => {
    const response = await api.put('/admin/usuarios', data);
    return response.data;
  },

  // Exclui um administrador
  delete: async (uuid) => {
    const response = await api.delete(`/admin/usuarios/${uuid}`);
    return response.data;
  }
};
