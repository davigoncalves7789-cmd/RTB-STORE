import axios from 'axios'
import { env } from '../config/env'
import { supabase } from '../config/supabase'

const api = axios.create({
  baseURL: env.apiUrl,
  timeout: 10000,
})

api.interceptors.request.use(async (config) => {
  const { data } = await supabase.auth.getSession()
  const token = data.session?.access_token
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default api