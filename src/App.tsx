import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { DishDetailModal } from './components/DishDetailModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { OrderDrawer } from './components/OrderDrawer';
import { RestaurantProvider } from './context/RestaurantContext';
import { HomePage } from './pages/HomePage';

const MenuPage = lazy(() => import('./pages/MenuPage').then((m) => ({ default: m.MenuPage })));
const ThaliBuilderPage = lazy(() =>
  import('./pages/ThaliBuilderPage').then((m) => ({ default: m.ThaliBuilderPage }))
);
const OrderPage = lazy(() => import('./pages/OrderPage').then((m) => ({ default: m.OrderPage })));
const ReservePage = lazy(() =>
  import('./pages/ReservePage').then((m) => ({ default: m.ReservePage }))
);
const HeritagePage = lazy(() =>
  import('./pages/HeritagePage').then((m) => ({ default: m.HeritagePage }))
);

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const PageLoader: React.FC = () => (
  <div className="flex min-h-[50vh] items-center justify-center bg-sandstone">
    <div className="rounded-full border border-brass/40 bg-khadi px-5 py-2.5 font-mono text-xs text-ink">
      Opening courtyard page…
    </div>
  </div>
);

export function App() {
  return (
    <RestaurantProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollToTop />
        <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-sandstone text-ink">
          <Navbar />
          <main className="flex-1">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/menu" element={<MenuPage />} />
                <Route path="/thali-builder" element={<ThaliBuilderPage />} />
                <Route path="/order" element={<OrderPage />} />
                <Route path="/reserve" element={<ReservePage />} />
                <Route path="/heritage" element={<HeritagePage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <OrderDrawer />
          <DishDetailModal />
        </div>
      </BrowserRouter>
    </RestaurantProvider>
  );
}

export default App;
