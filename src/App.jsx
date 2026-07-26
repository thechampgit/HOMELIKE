import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './features/components/Navbar';
import Footer from './features/components/Footer';
import BackgroundArtwork from './features/components/BackgroundArtwork';
import Home from './features/pages/Home';
import About from './features/pages/About';
import Services from './features/pages/Services';
import Rooms from './features/pages/Rooms';
import Contact from './features/pages/Contact';
import Login from './features/pages/Login';
import Dashboard from './features/pages/Dashboard';
import AdminDashboard from './features/pages/AdminDashboard';
import Safety from './features/pages/Safety';
import Kitchen from './features/pages/Kitchen';
import Handbook from './features/pages/Handbook';
import QuietHours from './features/pages/QuietHours';
import { ToastProvider } from './features/context/ToastContext';
import CinematicIntro from './features/components/CinematicIntro';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);

  const handleIntroComplete = () => {
    setIntroComplete(true);
  };

  return (
    <ToastProvider>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-theme-bg text-theme-ink dark:text-[#ede3cd] selection:bg-theme-terracotta selection:text-theme-paper relative overflow-x-hidden">
          {/* Background Japanese artwork design overlay */}
          <BackgroundArtwork />

          {/* Navigation Bar */}
          <Navbar introComplete={introComplete} />

          {/* Main Interface Content */}
          <main className="flex-grow relative z-10">
            <Routes>
              <Route path="/" element={<Home introComplete={introComplete} />} />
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

        {/* WebGL Cinematic Intro Overlay */}
        {!introComplete && (
          <CinematicIntro onComplete={handleIntroComplete} />
        )}
      </div>
    </Router>
  </ToastProvider>
  );
}
