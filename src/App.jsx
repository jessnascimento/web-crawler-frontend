import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import TopNav from './components/TopNav'
import {
  AlertIcon,
  BellIcon,
  BoxIcon,
  ChartIcon,
  ClockIcon,
  GlobeIcon,
  GridIcon,
  HelpIcon,
  HomeIcon,
  ScaleIcon,
  TruckIcon,
} from './components/Icons'
import { useAuth } from './context/AuthContext'
import { homeFor } from './utils/roles'
import AlertsPage from './pages/AlertsPage'
import ComparePage from './pages/ComparePage'
import ConsumerHome from './pages/ConsumerHome'
import DoubtsPage from './pages/DoubtsPage'
import ErrorsPage from './pages/ErrorsPage'
import HistoryPage from './pages/HistoryPage'
import LoginPage from './pages/LoginPage'
import MarketHome from './pages/MarketHome'
import ProductPage from './pages/ProductPage'
import ProductsPage from './pages/ProductsPage'
import RegisterPage from './pages/RegisterPage'
import ReportsPage from './pages/ReportsPage'
import SitesPage from './pages/SitesPage'
import SuppliersPage from './pages/SuppliersPage'

function GuestOnly() {
  const { user } = useAuth()
  if (user) return <Navigate to={homeFor(user.role)} replace />
  return <Outlet />
}

function RequireRole({ role }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/" replace />
  if (user.role !== role) return <Navigate to={homeFor(user.role)} replace />
  return <Outlet />
}

function HomeRedirect() {
  const { user } = useAuth()
  return <Navigate to={user ? homeFor(user.role) : '/'} replace />
}

function ConsumerShell() {
  return (
    <AppLayout
      items={[
        { to: '/consumidor', label: 'Início', icon: <HomeIcon />, match: (path) => path === '/consumidor' },
        {
          to: '/consumidor/comparar',
          label: 'Comparar preços',
          icon: <ScaleIcon />,
          match: (path) => path.startsWith('/consumidor/comparar') || path.startsWith('/consumidor/produto'),
        },
        { to: '/consumidor/alertas', label: 'Meus alertas', icon: <BellIcon /> },
        { to: '/consumidor/historico', label: 'Histórico de compras', icon: <ClockIcon /> },
      ]}
    >
      <Outlet />
    </AppLayout>
  )
}

function MarketShell() {
  return (
    <AppLayout
      items={[
        { to: '/mercado', label: 'Painel', icon: <GridIcon />, match: (path) => path === '/mercado' },
        { to: '/mercado/fornecedores', label: 'Fornecedores', icon: <TruckIcon /> },
        { to: '/mercado/produtos', label: 'Meus produtos', icon: <BoxIcon /> },
        { to: '/mercado/relatorios', label: 'Relatórios', icon: <ChartIcon /> },
      ]}
    >
      <Outlet />
    </AppLayout>
  )
}

function AdminShell() {
  return (
    <AppLayout
      items={[
        { to: '/admin', label: 'Sites', icon: <GlobeIcon />, match: (path) => path === '/admin' },
        { to: '/admin/duvidas', label: 'Dúvidas', icon: <HelpIcon /> },
        { to: '/admin/erros', label: 'Erros', icon: <AlertIcon /> },
      ]}
    >
      <Outlet />
    </AppLayout>
  )
}

export default function App() {
  return (
    <>
      <TopNav />
      <Routes>
        <Route element={<GuestOnly />}>
          <Route path="/" element={<LoginPage />} />
          <Route path="/cadastro" element={<RegisterPage />} />
        </Route>
        <Route element={<RequireRole role="consumidor" />}>
          <Route path="/consumidor" element={<ConsumerShell />}>
            <Route index element={<ConsumerHome />} />
            <Route path="comparar" element={<ComparePage />} />
            <Route path="produto/:id" element={<ProductPage />} />
            <Route path="alertas" element={<AlertsPage />} />
            <Route path="historico" element={<HistoryPage />} />
          </Route>
        </Route>
        <Route element={<RequireRole role="mercado" />}>
          <Route path="/mercado" element={<MarketShell />}>
            <Route index element={<MarketHome />} />
            <Route path="fornecedores" element={<SuppliersPage />} />
            <Route path="produtos" element={<ProductsPage />} />
            <Route path="relatorios" element={<ReportsPage />} />
          </Route>
        </Route>
        <Route element={<RequireRole role="admin" />}>
          <Route path="/admin" element={<AdminShell />}>
            <Route index element={<SitesPage />} />
            <Route path="duvidas" element={<DoubtsPage />} />
            <Route path="erros" element={<ErrorsPage />} />
          </Route>
        </Route>
        <Route path="*" element={<HomeRedirect />} />
      </Routes>
    </>
  )
}
