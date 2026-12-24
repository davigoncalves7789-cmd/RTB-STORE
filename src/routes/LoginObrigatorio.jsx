import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { entrarComGoogle, sair } from '../services/authService'
import { Button } from '../components/common/Button'

export function LoginObrigatorio({ children }) {
  const { usuario, carregando } = useAuth()
  const [erro, setErro] = useState(null)
  const [redirecionando, setRedirecionando] = useState(false)

  async function entrar() {
    setErro(null)
    setRedirecionando(true)
    try {
      await entrarComGoogle('/checkout')
    } catch {
      setErro('Não foi possível iniciar o login. Tente novamente.')
      setRedirecionando(false)
    }
  }

  if (carregando) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <p className="text-neutral-500">Carregando...</p>
      </div>
    )
  }

  if (!usuario) {
    return (
      <div className="mx-auto max-w-md px-4 py-10">
        <h1 className="text-2xl font-bold">Entre para finalizar a compra</h1>
        <p className="mt-3 text-neutral-600">
          Use sua conta Google para continuar. Seu carrinho fica guardado.
        </p>

        {erro && (
          <p role="alert" className="mt-4 text-sm text-red-600">
            {erro}
          </p>
        )}

        <Button onClick={entrar} disabled={redirecionando} className="mt-6 w-full">
          {redirecionando ? 'Abrindo o Google...' : 'Entrar com Google'}
        </Button>

        <Link
          to="/carrinho"
          className="mt-4 inline-block text-sm text-neutral-600 underline hover:text-neutral-900"
        >
          Voltar ao carrinho
        </Link>
      </div>
    )
  }

  return (
    <>
      <div className="mx-auto max-w-2xl px-4 pt-6 text-sm text-neutral-500">
        Entrou como {usuario.email} ·{' '}
        <button
          type="button"
          onClick={sair}
          className="underline hover:text-neutral-900"
        >
          Sair
        </button>
      </div>
      {children}
    </>
  )
}