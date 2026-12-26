import axios from 'axios'

const configuredBaseURL = process.env.VUE_APP_API_BASE_URL
const baseURL = configuredBaseURL
    || (process.env.NODE_ENV === 'development' ? 'http://127.0.0.1:8000' : '')
const normalizedBaseURL = baseURL.replace(/\/+$/, '')
const apiBaseURL = normalizedBaseURL.endsWith('/api')
    ? normalizedBaseURL
    : `${normalizedBaseURL}/api`

const api = axios.create({
    baseURL: apiBaseURL
})

api.interceptors.request.use(config => {
    const token = localStorage.getItem('auth_token')
        || sessionStorage.getItem('auth_token')

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})

export default api