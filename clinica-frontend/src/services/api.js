import axios from 'axios';

const api = axios.create({
  // Esta es la URL del Backend (Java)
  baseURL: 'http://localhost:8080/api' 
});

export default api;