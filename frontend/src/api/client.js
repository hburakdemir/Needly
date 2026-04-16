import axios from 'axios';

const client = axios.create({
  baseURL: 'http://localhost:5000/api'
});

client.interceptors.request.use((config) => {
  let token = localStorage.getItem('token');
  const rawSession = localStorage.getItem('needs-app-auth-session');
  if (rawSession) {
    try {
      token = JSON.parse(rawSession)?.token || token;
    } catch (error) {
      token = token || null;
    }
  }

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default client;
