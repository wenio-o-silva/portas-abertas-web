import { api } from './api';

export const institutionService = {
  // Busca todas as instituições (ignorando status) para o painel admin
  getAllAdmin: async () => {
    const response = await api.get('/admin/instituicoes');
    // the route GET /admin/instituicoes returns an array directly
    return response.data;
  },

  // Busca uma instituição específica por UUID para o painel admin
  getByUuidAdmin: async (uuid) => {
    const response = await api.get(`/admin/instituicao/uuid/${uuid}`);
    // the route GET /admin/instituicao/uuid/:uuid returns { response: [ { ... } ] }
    if (response.data && response.data.response && response.data.response.length > 0) {
      return response.data.response[0];
    }
    throw new Error('Instituição não encontrada');
  },

  // Cria uma nova instituição
  create: async (data) => {
    const response = await api.post('/instituicao', data);
    return response.data;
  },

  // Atualiza uma instituição existente
  update: async (uuid, data) => {
    // O PUT /instituicao espera o uuid no body
    const payload = { ...data, uuid };
    const response = await api.put('/instituicao', payload);
    return response.data;
  },

  // Exclui uma instituição
  delete: async (uuid) => {
    const response = await api.delete(`/instituicao/${uuid}`);
    return response.data;
  }
};
