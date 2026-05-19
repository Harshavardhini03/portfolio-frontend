import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept':       'application/json',
    'X-API-Key':    import.meta.env.VITE_API_KEY || '',
  },
  timeout: 10000,
})

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error.response?.data || error.message)
    return Promise.reject(error)
  }
)

export const getAbout      = () => api.get('/about')
export const getSkills     = () => api.get('/skills')
export const getProjects   = () => api.get('/projects')
export const getExperience = () => api.get('/experience')
export const getEducation  = () => api.get('/education')
export const submitContact = (data) => api.post('/contact', data)

export default api
