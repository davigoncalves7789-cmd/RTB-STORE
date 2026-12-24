import { supabase } from '../config/supabase'

export async function entrarComGoogle(destino) {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${window.location.origin}${destino}` },
  })
  if (error) throw error
}

export async function sair() {
  await supabase.auth.signOut()
}