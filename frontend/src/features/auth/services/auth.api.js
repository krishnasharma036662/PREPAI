import axios from 'axios'
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000', withCredentials: true })
export const register = async (body) => (await api.post('/api/auth/register', body)).data
export const login = async (body) => (await api.post('/api/auth/login', body)).data
export const logout = async () => (await api.get('/api/auth/logout')).data
export const getMe = async () => (await api.get('/api/auth/get-me')).data
