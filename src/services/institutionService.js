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

  // Busca todas as instituições públicas ativas
  getAllPublic: async (servico) => {
    const url = servico ? `/instituicoes?servico=${encodeURIComponent(servico)}` : '/instituicoes';
    const response = await api.get(url);
    // the route GET /instituicoes returns an array directly
    return response.data;
  },

  // Busca uma instituição ativa por UUID (acesso público)
  getByUuidPublic: async (uuid) => {
    const response = await api.get(`/instituicao/uuid/${uuid}`);
    if (response.data && response.data.response && response.data.response.length > 0) {
      return response.data.response[0];
    }
    throw new Error('Instituição não encontrada');
  },

  // Busca instituições por cidade ou cidade + serviço (filtro público)
  getByCityPublic: async (cidade, servico) => {
    if (servico) {
      const response = await api.get(`/instituicoes/filtro?cidade=${encodeURIComponent(cidade)}&servico=${encodeURIComponent(servico)}`);
      return response.data;
    } else {
      const response = await api.get(`/instituicoes/cidade/${encodeURIComponent(cidade)}`);
      return response.data;
    }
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
