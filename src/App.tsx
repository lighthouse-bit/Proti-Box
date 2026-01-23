import { Routes, Route, useLocation } from 'react-router-dom'; 
import { AnimatePresence } from 'framer-motion'; 
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ProductsPage from './pages/ProductsPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  const location = useLocation(); // This hook tracks the current URL

  return (
    <div className="flex flex-col min-h-screen bg-brand-background">
      <Navbar />
      <main className="flex-grow">
        {/* Wraps Routes with AnimatePresence */}
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />

            <Route path="*" element={<NotFoundPage />} /> 
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}

export default App;