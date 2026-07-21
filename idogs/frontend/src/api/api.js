import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('idogs_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// URL absolue vers une image stockée sur notre propre serveur backend
export const urlImage = (cheminRelatif) => {
  if (!cheminRelatif) return null;
  const racine = API_URL.replace('/api', '');
  return `${racine}${cheminRelatif}`;
};

export default api;
