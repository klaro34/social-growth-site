import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Page, ServicePackage } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CheckoutModal from './components/CheckoutModal';
import Home from './pages/Home';
import Services from './pages/Services';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedPackage, setSelectedPackage] = useState<ServicePackage | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Triggering order configuration modal
  const handleSelectPackage = (pkg: ServicePackage) => {
    setSelectedPackage(pkg);
    setIsCheckoutOpen(true);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} onSelectPackage={handleSelectPackage} />;
      case 'services':
        return <Services onSelectPackage={handleSelectPackage} />;
      case 'faq':
        return <FAQ />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setCurrentPage={setCurrentPage} onSelectPackage={handleSelectPackage} />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-white selection:bg-brand-accent/20 selection:text-white relative overflow-x-hidden" id="app-root-wrapper">
      {/* Absolute high-status luxury ambient background gradients */}
      <div className="pointer-events-none fixed inset-0 -z-30 h-full w-full bg-brand-bg" />
      
      {/* Upper radial orb */}
      <div className="pointer-events-none fixed top-[-15%] right-[-10%] -z-20 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.15)_0%,transparent_70%)] blur-[40px]" />
      
      {/* Lower radial orb */}
      <div className="pointer-events-none fixed bottom-[-10%] left-[-10%] -z-20 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.08)_0%,transparent_70%)] blur-[50px]" />

      {/* 1. STICKY NAVBAR */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* 2. MAIN CORE VIEWS PORTFOLIO */}
      <main className="min-h-[80vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="w-full"
            id={`page-wrapper-${currentPage}`}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. PREMIUM AGENCY FOOTER */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* 4. INSTANT SECURE DISPATCH CHECKOUT MODAL */}
      <CheckoutModal
        packageItem={selectedPackage}
        isOpen={isCheckoutOpen}
        onClose={() => {
          setIsCheckoutOpen(false);
          setSelectedPackage(null);
        }}
      />
    </div>
  );
}
