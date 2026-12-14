import axios from 'axios'
import { store } from '../store/store'
import { logout } from '../store/authSlice' 

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
})

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) store.dispatch(logout())
    return Promise.reject(error)
  }
)

export default api
