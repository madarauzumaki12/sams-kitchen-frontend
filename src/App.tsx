import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ToastContainer } from '@/components/Toast';
import { Home } from '@/pages/Home';
import { Menu } from '@/pages/Menu';
import { Deals } from '@/pages/Deals';
import { Delivery } from '@/pages/Delivery';
import { Recipes } from '@/pages/Recipes';
import { Apps } from '@/pages/Apps';
import { Checkout } from '@/pages/Checkout';
import { useToast } from '@/hooks/useToast';
import './App.css';

// Page transition wrapper
function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// Scroll to top on route change
function ScrollToTop() {
  const location = useLocation();
  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);
  
  return null;
}

// Toast Provider Component
function ToastProvider({ children }: { children: React.ReactNode }) {
  const { toasts, dismiss } = useToast();
  return (
    <>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#faf7f2] dark:bg-gray-900 flex items-center justify-center z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="font-serif text-3xl font-bold text-[#8e5d3d] mb-4">
            SAM'S <span className="text-[#c9a227]">KITCHEN</span>
          </div>
          <div className="w-48 h-1 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.5 }}
              className="h-full bg-[#8e5d3d]"
            />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <ToastProvider>
        <div className="min-h-screen bg-[#faf7f2] dark:bg-gray-900 transition-colors">
          <ScrollToTop />
          <Navbar />
          <PageTransition>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/deals" element={<Deals />} />
              <Route path="/delivery" element={<Delivery />} />
              <Route path="/recipes" element={<Recipes />} />
              <Route path="/apps" element={<Apps />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </PageTransition>
          <Footer />
        </div>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
