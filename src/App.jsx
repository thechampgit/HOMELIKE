import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackgroundArtwork from './components/BackgroundArtwork';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Rooms from './pages/Rooms';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import Safety from './pages/Safety';
import Kitchen from './pages/Kitchen';
import Handbook from './pages/Handbook';
import QuietHours from './pages/QuietHours';
import { ToastProvider } from './context/ToastContext';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <ToastProvider>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-theme-bg text-theme-ink dark:text-[#ede3cd] selection:bg-theme-terracotta selection:text-theme-paper relative overflow-x-hidden">
          {/* Background Japanese artwork design overlay */}
          <BackgroundArtwork />

          {/* Navigation Bar */}
          <Navbar />

          {/* Main Interface Content */}
          <main className="flex-grow relative z-10">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/rooms" element={<Rooms />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/safety" element={<Safety />} />
              <Route path="/kitchen" element={<Kitchen />} />
              <Route path="/handbook" element={<Handbook />} />
              <Route path="/quiet-hours" element={<QuietHours />} />
            </Routes>
          </main>

        {/* System Footer */}
        <Footer />
      </div>
    </Router>
  </ToastProvider>
  );
}
