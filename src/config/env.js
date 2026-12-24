export const env = {
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL,
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
  exigirLogin: import.meta.env.VITE_EXIGIR_LOGIN === 'true',
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
}