const API_BASE_URL = 'https://tralalero-api.vercel.app/api';

const apiRequest = async (endpoint) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Error en la API');
    }
    
    return data;
  } catch (error) {
    console.error('Error en API:', error);
    throw error;
  }
};

export const personajesService = {
  getAll: async () => {
    const data = await apiRequest('/personajes');
    return data.data;
  },

  getById: async (id) => {
    const data = await apiRequest(`/personajes/${id}`);
    return data.data;
  },

  search: async (query) => {
    const data = await apiRequest(`/personajes/search/${encodeURIComponent(query)}`);
    return data.data;
  }
};

export const API_CONFIG = {
  BASE_URL: API_BASE_URL,
  ENDPOINTS: {
    PERSONAJES: '/personajes',
    PERSONAJE_BY_ID: (id) => `/personajes/${id}`
  }
};

export const handleApiError = (error) => {
  if (error.message) {
    return error.message;
  }
  return 'Error de conexión. Por favor, intenta de nuevo.';
};