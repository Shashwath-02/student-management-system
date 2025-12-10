import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL;

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
})

export default API; 


