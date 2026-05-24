import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Rocket, Zap, MessageSquare, ShieldCheck } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  onOpenQuickCheckout?: () => void;
}

export default function Navbar({ currentPage, setCurrentPage, onOpenQuickCheckout }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Exquisite Growth', page: 'home' as Page },
    { label: 'Growth Packages', page: 'services' as Page },
    { label: 'Safety Guidelines & FAQ', page: 'faq' as Page },
    { label: 'Private Desk', page: 'contact' as Page },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-brand-border bg-brand-bg/85 shadow-lg backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
        id="main-app-header"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => {
                setCurrentPage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex items-center gap-2 cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
              id="header-brand-logo"
            >
              <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-brand-surface border border-brand-border shadow-md overflow-hidden">
                {!logoError ? (
                  <img
                    src="/logo.png"
                    alt="Boostify Logo"
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-cover rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="h-2.5 w-2.5 rounded-full bg-brand-accent animate-pulse" />
                )}
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-extrabold tracking-tight text-white font-display uppercase">
                  Boostify<span className="text-brand-accent"> MA</span>
                </span>
                <span className="text-[8px] font-bold font-mono tracking-widest text-neutral-500 uppercase -mt-0.5">
                  Influence Desk
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1.5" id="desktop-nav">
              {menuItems.map((item) => {
                const isActive = currentPage === item.page;
                return (
                  <button
                    key={item.page}
                    onClick={() => {
                      setCurrentPage(item.page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`relative px-4 py-2 text-xs font-semibold tracking-wide rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-neutral-400 hover:text-neutral-200 hover:bg-white/5'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="nav-pill"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full border border-brand-accent/30 bg-brand-accent/10 shadow-sm shadow-brand-accent/5"
                      />
                    )}
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Premium CTA Button */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="https://www.instagram.com/boostify_maa/"
                target="_blank"
                rel="noopener noreferrer"
                title="Follow our Instagram @boostify_maa"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-950/30 text-neutral-400 hover:bg-neutral-800 hover:text-white transition-all hover:scale-105"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              <button
                onClick={() => {
                  setCurrentPage('services');
                  setTimeout(() => {
                    const el = document.getElementById('services-grid-anchor');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 100);
                }}
                className="group relative flex items-center gap-1.5 overflow-hidden rounded-full border border-brand-accent/30 bg-brand-accent/5 px-4 py-2 text-xs font-semibold text-brand-accent transition-all duration-300 hover:bg-brand-accent/15 hover:text-white"
                id="header-cta"
              >
                <Zap size={13} className="text-brand-accent animate-pulse" />
                Boost Live
              </button>
            </div>

            {/* Mobile Menu Actuator */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-950/30 text-neutral-400 hover:bg-neutral-800 hover:text-white md:hidden"
              aria-label="Toggle navigation menu"
              id="mobile-menu-actuate"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-30 border-b border-brand-border bg-brand-bg/95 shadow-2xl backdrop-blur-lg md:hidden"
            id="mobile-nav-panel"
          >
            <div className="space-y-1.5 px-6 py-5">
              {menuItems.map((item) => {
                const isActive = currentPage === item.page;
                return (
                  <button
                    key={item.page}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setCurrentPage(item.page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`block w-full rounded-xl px-4 py-3 text-sm font-semibold tracking-wide text-left transition-all ${
                      isActive
                        ? 'bg-brand-accent/10 text-brand-accent border-l-2 border-brand-accent pl-3'
                        : 'text-neutral-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="pt-4 border-t border-brand-border flex flex-col gap-3">
                <a
                  href="https://www.instagram.com/boostify_maa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-neutral-800 bg-neutral-950/40 py-3 text-sm font-semibold text-neutral-300 hover:text-white"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <svg className="h-4 w-4 text-pink-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                  </svg>
                  Follow Official Instagram
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setCurrentPage('services');
                  }}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-accent to-indigo-600 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-accent/20"
                >
                  <Zap size={14} className="text-white" />
                  Order Growth Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
