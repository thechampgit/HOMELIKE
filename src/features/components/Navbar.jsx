import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import ConfirmModal from './ConfirmModal';

export default function Navbar({ introComplete = true }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);

  useEffect(() => {
    setIsAuthenticated(localStorage.getItem('isAuthenticated') === 'true');
  }, [location]);

  const handleLogoutClick = () => {
    setIsLogoutConfirmOpen(true);
  };

  const handleConfirmLogout = () => {
    setIsLogoutConfirmOpen(false);
    localStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
    navigate('/');
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Suites', path: '/rooms' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <motion.nav
        key={introComplete ? 'intro-done' : 'intro-active'}
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-theme-bg/95 border-b border-theme-ink/80 py-3 shadow-md shadow-black/10'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo - Rising Sun Stamp motif */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-9 h-9 rounded-full bg-theme-terracotta flex items-center justify-center border-2 border-theme-ink group-hover:scale-105 transition-transform duration-300">
                <span className="text-theme-paper font-serif font-black text-sm tracking-tighter">宿</span>
              </div>
              <span className="font-serif text-xl font-bold tracking-wider text-theme-text-light group-hover:text-theme-mustard transition-colors duration-300">
                HOME<span className="text-theme-terracotta">LIKE</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `relative px-3 py-2 text-xs font-bold uppercase tracking-widest font-serif transition-colors duration-200 ${
                      isActive
                        ? 'text-theme-text-light'
                        : 'text-theme-mustard/90 hover:text-theme-text-light'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.name}</span>
                      {isActive && (
                        <motion.div
                          layoutId="activeTabRed"
                          className="absolute bottom-0 left-1 right-1 h-[2px] bg-theme-terracotta rounded-full"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
              <div className="pl-3 border-l border-theme-ink/20">
                <ThemeToggle />
              </div>
            </div>

            {/* Hanko Stamp Login Button */}
            <div className="hidden md:flex items-center space-x-3">
              {isAuthenticated && (
                <Link
                  to="/dashboard"
                  title="Resident Dashboard"
                  className="w-9 h-9 rounded-full bg-theme-paper-light border border-theme-ink flex items-center justify-center text-theme-ink hover:border-theme-terracotta hover:text-theme-terracotta hover:scale-105 transition-all duration-300"
                >
                  <User className="w-5 h-5" />
                </Link>
              )}
              {isAuthenticated ? (
                <button
                  onClick={handleLogoutClick}
                  className="hanko-stamp text-xs tracking-widest hover:bg-theme-terracotta hover:text-theme-paper transition-all duration-300 cursor-pointer"
                >
                  LOGOUT
                </button>
              ) : (
                <Link
                  to="/login"
                  className="hanko-stamp text-xs tracking-widest hover:bg-theme-terracotta hover:text-theme-paper transition-all duration-300"
                >
                  SIGN UP
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="flex md:hidden items-center space-x-2">
              <ThemeToggle />
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-theme-mustard hover:text-theme-text-light focus:outline-none p-2 rounded-md transition-colors"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer with paper texture */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 z-40 md:hidden"
            />
            {/* Drawer styled like a paper slip */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 right-0 w-4/5 max-w-sm h-full bg-theme-paper border-l-2 border-theme-ink z-50 md:hidden flex flex-col p-6 shadow-2xl relative"
            >
              {/* Halftone texture inside menu */}
              <div className="absolute inset-0 halftone-bg pointer-events-none" />

              <div className="flex items-center justify-between pb-6 border-b-2 border-theme-ink/30 relative">
                <Link to="/" className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-theme-terracotta flex items-center justify-center border border-theme-ink">
                    <span className="text-theme-paper font-serif font-black text-xs">宿</span>
                  </div>
                  <span className="font-serif text-lg font-bold tracking-wider text-theme-ink">
                    HOSTEL<span className="text-theme-terracotta">HUB</span>
                  </span>
                </Link>
                <div className="flex items-center space-x-2">
                  <ThemeToggle />
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-theme-ink-light hover:text-theme-ink p-2 rounded-md"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
              </div>

              <div className="flex-grow py-8 space-y-4 relative">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded border border-transparent font-serif text-sm font-bold tracking-widest uppercase transition-all ${
                        isActive
                          ? 'bg-theme-terracotta/10 text-theme-terracotta border-theme-terracotta/30 border-l-4 border-l-theme-terracotta'
                          : 'text-theme-ink-light hover:bg-theme-ink/5 hover:text-theme-ink'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
              </div>

              <div className="pt-6 border-t border-theme-ink/35 relative space-y-3">
                {isAuthenticated && (
                  <Link
                    to="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="w-full block text-center hanko-stamp py-3 font-serif font-bold uppercase tracking-wider text-xs hover:bg-theme-terracotta hover:text-theme-paper transition-all"
                  >
                    DASHBOARD
                  </Link>
                )}
                {isAuthenticated ? (
                  <button
                    onClick={() => {
                      handleLogoutClick();
                      setIsOpen(false);
                    }}
                    className="w-full text-center hanko-stamp py-3 font-serif font-bold uppercase tracking-wider text-xs hover:bg-theme-terracotta hover:text-theme-paper transition-all cursor-pointer"
                  >
                    LOGOUT
                  </button>
                ) : (
                  <Link
                    to="/login"
                    className="w-full text-center hanko-stamp py-3 font-serif font-bold uppercase tracking-wider text-xs hover:bg-theme-terracotta hover:text-theme-paper transition-all"
                  >
                    Access Portal
                  </Link>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <ConfirmModal
        isOpen={isLogoutConfirmOpen}
        onClose={() => setIsLogoutConfirmOpen(false)}
        onConfirm={handleConfirmLogout}
      />
    </>
  );
}
