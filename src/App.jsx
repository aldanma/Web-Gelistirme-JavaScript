import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import Explore from './pages/Explore'

// Sayfalar ayrı yüklenir
const Journey = lazy(() => import('./pages/Journey'))
const Workouts = lazy(() => import('./pages/Workouts'))
const Nutrition = lazy(() => import('./pages/Nutrition'))
const Saved = lazy(() => import('./pages/Saved'))
const Profile = lazy(() => import('./pages/Profile'))
const NotFound = lazy(() => import('./pages/NotFound'))

const Loading = () => <div className="py-20 text-center text-sm text-muted">Yükleniyor…</div>

const page = (Component) => (
  <Suspense fallback={<Loading />}>
    <Component />
  </Suspense>
)

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Explore />} />
            <Route path="yolculugum" element={page(Journey)} />
            <Route path="antrenman" element={page(Workouts)} />
            <Route path="beslenme" element={page(Nutrition)} />
            <Route path="kayitlar" element={page(Saved)} />
            <Route path="profil" element={page(Profile)} />
            {/* index.html ile açılırsa ana sayfaya yönlendir */}
            <Route path="index.html" element={<Navigate to="/" replace />} />
            <Route path="*" element={page(NotFound)} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
