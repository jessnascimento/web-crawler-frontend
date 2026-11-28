import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import TopNav from './components/TopNav'
import {
  BellIcon,
  BoxIcon,
  ChartIcon,
  ClockIcon,
  GridIcon,
  HomeIcon,
  ScaleIcon,
  TruckIcon,
} from './components/Icons'
import { usePersona } from './hooks/usePersona'
import AlertsPage from './pages/AlertsPage'
import ComparePage from './pages/ComparePage'
import ConsumerHome from './pages/ConsumerHome'
import HistoryPage from './pages/HistoryPage'
import LoginPage from './pages/LoginPage'
import MarketHome from './pages/MarketHome'
import ProductPage from './pages/ProductPage'
import ProductsPage from './pages/ProductsPage'
import RegisterPage from './pages/RegisterPage'
import ReportsPage from './pages/ReportsPage'
import SuppliersPage from './pages/SuppliersPage'

function ConsumerShell() {
  const { persona, preview } = usePersona('consumidor')
  return (
    <AppLayout
      persona={persona}
      preview={preview}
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
  const { persona, preview } = usePersona('mercado')
  return (
    <AppLayout
      persona={persona}
      preview={preview}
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

export default function App() {
  return (
    <>
      <TopNav />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/cadastro" element={<RegisterPage />} />
        <Route path="/consumidor" element={<ConsumerShell />}>
          <Route index element={<ConsumerHome />} />
          <Route path="comparar" element={<ComparePage />} />
          <Route path="produto/:id" element={<ProductPage />} />
          <Route path="alertas" element={<AlertsPage />} />
          <Route path="historico" element={<HistoryPage />} />
        </Route>
        <Route path="/mercado" element={<MarketShell />}>
          <Route index element={<MarketHome />} />
          <Route path="fornecedores" element={<SuppliersPage />} />
          <Route path="produtos" element={<ProductsPage />} />
          <Route path="relatorios" element={<ReportsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
