import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { MainLayout } from '../components/layout/MainLayout'
import { LoginObrigatorio } from './LoginObrigatorio'
import { env } from '../config/env'

const Home = lazy(() => import('../pages/Home').then((m) => ({ default: m.Home })))
const ProductPage = lazy(() =>
  import('../pages/ProductPage').then((m) => ({ default: m.ProductPage }))
)
const Cart = lazy(() => import('../pages/Cart').then((m) => ({ default: m.Cart })))
const Favorites = lazy(() =>
  import('../pages/Favorites').then((m) => ({ default: m.Favorites }))
)
const Checkout = lazy(() =>
  import('../pages/Checkout').then((m) => ({ default: m.Checkout }))
)
const Admin = lazy(() =>
  import('../pages/Admin').then((m) => ({ default: m.Admin }))
)
const Privacidade = lazy(() =>
  import('../pages/Privacidade').then((m) => ({ default: m.Privacidade }))
)

function CarregandoPagina() {
  return <div className="mx-auto max-w-6xl px-4 py-10 text-neutral-400">Carregando…</div>
}

export function AppRoutes() {
  return (
    <Suspense fallback={<CarregandoPagina />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/produto/:id" element={<ProductPage />} />
          <Route path="/carrinho" element={<Cart />} />
          <Route path="/favoritos" element={<Favorites />} />
          <Route
            path="/checkout"
            element={
              env.exigirLogin ? (
                <LoginObrigatorio>
                  <Checkout />
                </LoginObrigatorio>
              ) : (
                <Checkout />
              )
            }
          />
          <Route path="/privacidade" element={<Privacidade />} />
          <Route path="/admin" element={<Admin />} />
        </Route>
      </Routes>
    </Suspense>
  )
}