import { useEffect, useState } from 'react'
import { supabase } from '../config/supabase'

export function useAuth() {
  const [sessao, setSessao] = useState(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSessao(data.session))
    const { data } = supabase.auth.onAuthStateChange((_evento, nova) =>
      setSessao(nova)
    )
    return () => data.subscription.unsubscribe()
  }, [])

  return {
    sessao,
    usuario: sessao?.user ?? null,
    carregando: sessao === undefined,
  }
}