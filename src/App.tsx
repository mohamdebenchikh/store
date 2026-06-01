import { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import { CartProvider } from './context/CartContext'
import { LanguageProvider } from './context/LanguageContext'
import CartSidebar from './components/ui/CartSidebar'
import WhatsAppButton from './components/ui/WhatsAppButton'
import useScrollToTop from './hooks/useScrollToTop'

// Lazy loaded pages
const Home = lazy(() => import('./pages/Home'))
const Shop = lazy(() => import('./pages/Shop'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))
const Checkout = lazy(() => import('./pages/Checkout'))
const AboutPage = lazy(() => import('./components/sections/About'))
const NotFound = lazy(() => import('./pages/NotFound'))

const AppContent = () => {
  useScrollToTop();
  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <CartSidebar />
      <WhatsAppButton />
      
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-ivory">
          <div className="w-12 h-12 border-2 border-gold/20 border-t-gold rounded-full animate-spin" />
        </div>
      }>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:slug" element={<ProductDetail />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      <Footer />
    </div>
  );
};

function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <Router>
          <AppContent />
        </Router>
      </CartProvider>
    </LanguageProvider>
  )
}

export default App
