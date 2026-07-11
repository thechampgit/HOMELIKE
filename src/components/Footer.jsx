import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="relative bg-theme-paper text-theme-ink border-t-2 border-theme-ink pt-16 pb-8 overflow-hidden">
      {/* Halftone texture background */}
      <div className="absolute inset-0 halftone-bg pointer-events-none" />

      {/* Sumi-e Plum Blossom Branch Artwork in Background */}
      <div className="absolute bottom-0 left-0 w-[42vw] h-full max-w-[420px] pointer-events-none z-0 opacity-20 dark:opacity-10 -translate-x-[6%] translate-y-[8%] select-none animate-branch-sway-left">
        <svg
          className="w-full h-full"
          viewBox="0 0 350 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main Calligraphy-style Ink Branch */}
          <path
            d="M 0 380 Q 80 340 100 280 T 160 250 T 210 200 T 260 210 T 320 180"
            stroke="#2b2824"
            className="stroke-theme-ink"
            strokeWidth="5.5"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* Secondary branch splits */}
          <path
            d="M 100 280 Q 120 220 150 190 T 180 150"
            stroke="#2b2824"
            className="stroke-theme-ink"
            strokeWidth="3.8"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M 160 250 Q 180 280 210 290 T 240 320"
            stroke="#2b2824"
            className="stroke-theme-ink"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M 210 200 Q 230 140 210 110 T 190 70"
            stroke="#2b2824"
            className="stroke-theme-ink"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M 260 210 Q 280 250 310 260"
            stroke="#2b2824"
            className="stroke-theme-ink"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
          />
          
          {/* Twigs */}
          <path d="M 150 190 Q 170 180 190 185" stroke="#2b2824" className="stroke-theme-ink" strokeWidth="1.5" opacity="0.8" />
          <path d="M 210 110 Q 230 105 240 90" stroke="#2b2824" className="stroke-theme-ink" strokeWidth="1.5" opacity="0.8" />
          <path d="M 180 150 Q 190 130 170 120" stroke="#2b2824" className="stroke-theme-ink" strokeWidth="1.5" opacity="0.8" />
          <path d="M 320 180 Q 330 160 345 165" stroke="#2b2824" className="stroke-theme-ink" strokeWidth="1.5" opacity="0.8" />

          {/* Red Plum blossoms (detailed 5-petal vector heads) */}
          <g>
            <defs>
              <g id="footer-plum-blossom">
                <circle cx="0" cy="0" r="4.5" fill="#cc5b36" className="fill-theme-terracotta" />
                <path d="M 0 -4.5 C -3 -9, -9 -3, 0 -11 C 9 -3, 3 -9, 0 -4.5" fill="#cc5b36" className="fill-theme-terracotta" />
                <path d="M 0 -4.5 C -3 -9, -9 -3, 0 -11 C 9 -3, 3 -9, 0 -4.5" fill="#cc5b36" className="fill-theme-terracotta" transform="rotate(72)" />
                <path d="M 0 -4.5 C -3 -9, -9 -3, 0 -11 C 9 -3, 3 -9, 0 -4.5" fill="#cc5b36" className="fill-theme-terracotta" transform="rotate(144)" />
                <path d="M 0 -4.5 C -3 -9, -9 -3, 0 -11 C 9 -3, 3 -9, 0 -4.5" fill="#cc5b36" className="fill-theme-terracotta" transform="rotate(216)" />
                <path d="M 0 -4.5 C -3 -9, -9 -3, 0 -11 C 9 -3, 3 -9, 0 -4.5" fill="#cc5b36" className="fill-theme-terracotta" transform="rotate(288)" />
                <circle cx="0" cy="0" r="1.5" fill="#f6ebd4" className="fill-theme-paper" />
                <circle cx="0" cy="0" r="0.6" fill="#d4a76a" className="fill-theme-mustard" />
              </g>
              <g id="footer-plum-bud">
                <circle cx="0" cy="0" r="3" fill="#cc5b36" className="fill-theme-terracotta" stroke="#2b2824" className="stroke-theme-ink" strokeWidth="0.5" />
                <circle cx="0.8" cy="-0.8" r="1.2" fill="#fff" opacity="0.6" />
              </g>
            </defs>

            {/* Placed blossoms on branch joints/tips */}
            <use href="#footer-plum-blossom" x="320" y="180" />
            <use href="#footer-plum-blossom" x="260" y="210" transform="scale(0.9) translate(30, 20)" />
            <use href="#footer-plum-blossom" x="210" y="200" transform="scale(1.1) translate(-10, -10)" />
            <use href="#footer-plum-blossom" x="160" y="250" />
            <use href="#footer-plum-blossom" x="100" y="280" transform="scale(1.15) translate(-10, -20)" />
            
            <use href="#footer-plum-blossom" x="150" y="190" transform="scale(0.95)" />
            <use href="#footer-plum-blossom" x="180" y="150" transform="scale(0.85) translate(30, 25)" />
            
            <use href="#footer-plum-blossom" x="210" y="110" transform="scale(1.05) translate(-10, -10)" />
            <use href="#footer-plum-blossom" x="190" y="70" transform="scale(0.9) translate(20, 10)" />

            <use href="#footer-plum-blossom" x="210" y="290" transform="scale(0.85) translate(35, 50)" />
            <use href="#footer-plum-blossom" x="240" y="320" transform="scale(0.9) translate(-25, -30)" />
            <use href="#footer-plum-blossom" x="310" y="260" transform="scale(0.8) translate(80, 60)" />

            {/* Buds */}
            <use href="#footer-plum-bud" x="190" y="185" />
            <use href="#footer-plum-bud" x="240" y="90" />
            <use href="#footer-plum-bud" x="170" y="120" />
            <use href="#footer-plum-bud" x="345" y="165" />
            <use href="#footer-plum-bud" x="70" y="330" />
          </g>
        </svg>
      </div>

      {/* Decorative Stamp element - interactive rotation */}
      <div className="absolute top-10 right-20 w-24 h-24 rounded border-4 border-dashed border-theme-terracotta/20 flex items-center justify-center -rotate-12 select-none transition-all duration-700 hover:rotate-6 hover:scale-105 hover:border-theme-terracotta/40 cursor-help z-10">
        <span className="font-serif font-black text-xs text-theme-terracotta/20 tracking-widest text-center">
          INDIA<br />EDITION
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-theme-ink/30">
          
          {/* Brand Col */}
          <div className="space-y-6 text-left">
            <Link to="/" className="flex items-center space-x-3 group w-fit">
              <div className="w-9 h-9 rounded-full bg-theme-terracotta flex items-center justify-center border border-theme-ink group-hover:rotate-12 group-hover:scale-105 transition-all duration-300">
                <span className="text-theme-paper font-serif font-black text-sm">宿</span>
              </div>
              <span className="font-serif text-xl font-bold tracking-wider text-theme-ink group-hover:text-theme-terracotta transition-colors duration-300">
                HOME<span className="text-theme-terracotta">LIKE</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-theme-ink-light leading-relaxed max-w-sm font-sans">
              Cozy, minimalist co-living spaces optimized for scholars and makers. Experience balanced living inspired by Japanese print and architecture.
            </p>
            <div className="flex space-x-3 font-serif text-xs font-bold">
              <a
                href="#"
                className="relative pb-0.5 hover:text-theme-terracotta transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-theme-terracotta hover:after:w-full after:transition-all after:duration-300"
              >
                TWITTER
              </a>
              <span className="text-theme-ink-light/40">/</span>
              <a
                href="#"
                className="relative pb-0.5 hover:text-theme-terracotta transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-theme-terracotta hover:after:w-full after:transition-all after:duration-300"
              >
                FACEBOOK
              </a>
              <span className="text-theme-ink-light/40">/</span>
              <a
                href="#"
                className="relative pb-0.5 hover:text-theme-terracotta transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-theme-terracotta hover:after:w-full after:transition-all after:duration-300"
              >
                INSTAGRAM
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="text-left">
            <h3 className="font-serif text-xs font-bold uppercase tracking-widest text-theme-ink mb-6 pb-2 border-b border-theme-ink/20 flex items-center">
              <span className="w-1.5 h-1.5 bg-theme-terracotta rounded-full mr-2" />
              Book Guide
            </h3>
            <ul className="space-y-3 font-serif text-xs font-bold">
              {[
                { name: 'Dashboard Home', path: '/' },
                { name: 'Our Philosophy', path: '/about' },
                { name: 'Room Amenities', path: '/services' },
                { name: 'Living Suites', path: '/rooms' },
                { name: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center text-theme-ink-light hover:text-theme-terracotta transition-colors relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-theme-terracotta hover:after:w-[calc(100%-16px)] after:transition-all after:duration-300"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-theme-terracotta" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resident Handbook Registry */}
          <div className="text-left">
            <h3 className="font-serif text-xs font-bold uppercase tracking-widest text-theme-ink mb-6 pb-2 border-b border-theme-ink/20 flex items-center">
              <span className="w-1.5 h-1.5 bg-theme-sage rounded-full mr-2" />
              Resident Log
            </h3>
            <ul className="space-y-3 text-xs text-theme-ink-light font-sans font-medium">
              <li>
                <Link
                  to="/handbook"
                  className="group relative pb-0.5 hover:text-theme-terracotta transition-colors flex items-center justify-between font-serif font-bold after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-theme-terracotta hover:after:w-full after:transition-all after:duration-300"
                >
                  <span>Resident Handbook</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-theme-ink/10 group-hover:bg-theme-terracotta group-hover:text-theme-paper text-theme-ink font-mono font-normal transition-colors">READ</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/kitchen"
                  className="relative pb-0.5 hover:text-theme-terracotta transition-colors block after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-theme-terracotta hover:after:w-full after:transition-all after:duration-300 w-fit font-serif font-bold"
                >
                  Shared Kitchen Guide
                </Link>
              </li>
              <li>
                <Link
                  to="/quiet-hours"
                  className="relative pb-0.5 hover:text-theme-terracotta transition-colors block after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-theme-terracotta hover:after:w-full after:transition-all after:duration-300 w-fit font-serif font-bold"
                >
                  Quiet Hours Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/safety"
                  className="relative pb-0.5 hover:text-theme-terracotta transition-colors block after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-theme-terracotta hover:after:w-full after:transition-all after:duration-300 w-fit font-serif font-bold"
                >
                  Safety Protocols
                </Link>
              </li>
              <li className="pt-2">
                <span className="hanko-stamp-green text-[10px] tracking-widest py-1 px-2 rotate-0 inline-block transition-all duration-300 hover:-rotate-3 hover:scale-105 cursor-pointer">
                  SYSTEM OFFICIAL
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div className="text-left">
            <h3 className="font-serif text-xs font-bold uppercase tracking-widest text-theme-ink mb-6 pb-2 border-b border-theme-ink/20 flex items-center">
              <span className="w-1.5 h-1.5 bg-theme-mustard rounded-full mr-2" />
              Subscribe
            </h3>
            <p className="text-xs text-theme-ink-light mb-4 leading-relaxed font-sans">
              Sign up for our catalog updates, suite vacancies, and cultural community events.
            </p>
            <form onSubmit={handleSubmit} className="space-y-2">
              <div className="relative flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address..."
                  required
                  className="w-full px-3 py-2.5 bg-theme-paper-light border border-theme-ink rounded text-xs text-theme-ink focus:outline-none focus:border-theme-terracotta focus:ring-1 focus:ring-theme-terracotta/30 font-mono placeholder-theme-ink-light/50 transition-all shadow-inner"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 py-1.5 px-3 bg-theme-terracotta text-theme-paper hover:bg-theme-terracotta-dark rounded text-[10px] font-serif font-black uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-[1px_1px_0px_var(--color-theme-ink)] hover:shadow-[2px_2px_0px_var(--color-theme-ink)] cursor-pointer"
                >
                  OK
                </button>
              </div>
              {subscribed && (
                <p className="text-[10px] text-theme-sage font-serif font-bold animate-pulse">
                  ✓ Registered in system ledger.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-theme-ink-light font-serif font-bold">
          <p>
            &copy; {new Date().getFullYear()} HOMELIKE INC. INDIA CLUSTER. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-6">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setIsPrivacyOpen(true);
              }}
              className="relative pb-0.5 hover:text-theme-terracotta transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-theme-terracotta hover:after:w-full after:transition-all after:duration-300"
            >
              PRIVACY POLICY
            </a>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setIsTermsOpen(true);
              }}
              className="relative pb-0.5 hover:text-theme-terracotta transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-theme-terracotta hover:after:w-full after:transition-all after:duration-300"
            >
              TERMS OF USE
            </a>
            <a
              href="#"
              className="relative pb-0.5 hover:text-theme-terracotta transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-theme-terracotta hover:after:w-full after:transition-all after:duration-300"
            >
              ADMIN LEDGER
            </a>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isPrivacyOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative w-full max-w-3xl max-h-[85vh] bg-theme-paper border-2 border-theme-ink rounded-xl shadow-[6px_6px_0px_var(--color-theme-ink)] flex flex-col overflow-hidden text-left"
            >
              {/* Halftone print pattern overlay */}
              <div className="absolute inset-0 halftone-bg pointer-events-none" />

              {/* Modal Header */}
              <div className="relative z-10 px-6 py-4 bg-theme-paper-light border-b border-theme-ink flex justify-between items-center shrink-0">
                <div className="flex items-center space-x-3">
                  <span className="hanko-stamp text-[10px] py-0.5 px-2 rotate-2 bg-theme-sage/10 text-theme-sage border-theme-sage shrink-0">
                    SECURED PROTOCOL
                  </span>
                  <h2 className="font-serif text-lg font-black text-theme-ink leading-none">
                    PRIVACY POLICY
                  </h2>
                </div>
                <button
                  onClick={() => setIsPrivacyOpen(false)}
                  className="p-1 rounded-full border border-theme-ink bg-theme-terracotta hover:bg-theme-sage hover:text-theme-paper transition-all duration-200 hover:rotate-90 shadow-[1px_1px_0px_var(--color-theme-ink)] hover:shadow-none cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="relative z-10 p-6 overflow-y-auto font-sans text-xs text-theme-ink-light space-y-4 scrollbar-thin scrollbar-thumb-theme-ink scrollbar-track-transparent">
                <div className="border-b border-theme-ink/10 pb-4 mb-4 font-mono text-[12px] text-theme-sage">
                  <span>EFFECTIVE DATE: JULY 10, 2026</span>
                </div>
                
                <p className="leading-relaxed">
                  Welcome to <strong>HOMELIKE</strong>. We value your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, store, and safeguard your information when you use our website, mobile application, or hostel services.
                </p>

                <div className="space-y-4">
                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">1. Information We Collect</h3>
                    <p className="leading-relaxed">We may collect the following information when you use our services:</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-theme-paper-light/50 border border-theme-ink/20 p-3 rounded font-serif text-[10px] leading-relaxed">
                      <div>
                        <strong className="text-theme-violet uppercase block mb-1">Personal Information</strong>
                        <ul className="list-disc pl-4 space-y-0.5">
                          <li>Full Name</li>
                          <li>Email Address</li>
                          <li>Phone Number</li>
                          <li>Date of Birth</li>
                          <li>Government-issued ID (for verification)</li>
                          <li>Emergency Contact Information</li>
                        </ul>
                      </div>
                      <div>
                        <strong className="text-theme-violet uppercase block mb-1">Booking Information</strong>
                        <ul className="list-disc pl-4 space-y-0.5">
                          <li>Room Preferences</li>
                          <li>Check-in and Check-out Dates</li>
                          <li>Payment Details</li>
                          <li>Booking History</li>
                        </ul>
                      </div>
                      <div>
                        <strong className="text-theme-violet uppercase block mb-1">Usage Information</strong>
                        <ul className="list-disc pl-4 space-y-0.5">
                          <li>Device Information</li>
                          <li>IP Address</li>
                          <li>Browser Type</li>
                          <li>App Usage Analytics</li>
                          <li>Cookies and Similar Technologies</li>
                        </ul>
                      </div>
                    </div>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">2. How We Use Your Information</h3>
                    <p className="leading-relaxed">We use your information to:</p>
                    <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                      <li>Process hostel bookings</li>
                      <li>Verify resident identity</li>
                      <li>Manage reservations</li>
                      <li>Provide customer support</li>
                      <li>Send booking confirmations and updates</li>
                      <li>Improve our website and services</li>
                      <li>Maintain hostel security</li>
                      <li>Comply with legal obligations</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">3. Information Sharing</h3>
                    <p className="leading-relaxed">We do not sell your personal information.</p>
                    <p className="leading-relaxed">Your information may only be shared with:</p>
                    <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                      <li>Payment service providers</li>
                      <li>Government authorities when required by law</li>
                      <li>Authorized staff responsible for hostel operations</li>
                      <li>Technology partners that help operate our platform</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">4. Data Security</h3>
                    <p className="leading-relaxed">We implement industry-standard security measures to protect your information, including:</p>
                    <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                      <li>Secure servers</li>
                      <li>Encrypted data transmission</li>
                      <li>Restricted staff access</li>
                      <li>Regular security monitoring</li>
                    </ul>
                    <p className="italic text-[10px] text-theme-ink-light/80 mt-1">
                      While we strive to protect your data, no online system can guarantee absolute security.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">5. Cookies</h3>
                    <p className="leading-relaxed">Our website may use cookies to:</p>
                    <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                      <li>Remember your preferences</li>
                      <li>Improve website performance</li>
                      <li>Analyze visitor traffic</li>
                      <li>Enhance your browsing experience</li>
                    </ul>
                    <p className="leading-relaxed">You can disable cookies through your browser settings if you prefer.</p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">6. Your Rights</h3>
                    <p className="leading-relaxed">You may have the right to:</p>
                    <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                      <li>Access your personal information</li>
                      <li>Request corrections</li>
                      <li>Request deletion of your data</li>
                      <li>Withdraw consent where applicable</li>
                      <li>Opt out of promotional communications</li>
                    </ul>
                    <p className="leading-relaxed">Requests can be made by contacting us using the details below.</p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">7. Data Retention</h3>
                    <p className="leading-relaxed">We retain your personal information only for as long as necessary to:</p>
                    <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                      <li>Provide our services</li>
                      <li>Maintain booking records</li>
                      <li>Meet legal and regulatory requirements</li>
                      <li>Resolve disputes</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">8. Third-Party Services</h3>
                    <p className="leading-relaxed">
                      Our website may contain links to third-party websites or integrate services such as online payment gateways, maps and location services, or social media platforms. We are not responsible for the privacy practices of these third-party services.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">9. Children's Privacy</h3>
                    <p className="leading-relaxed">
                      Our services are intended for individuals who are legally eligible to book accommodation. We do not knowingly collect personal information from children without appropriate consent.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">10. Changes to This Privacy Policy</h3>
                    <p className="leading-relaxed">
                      We may update this Privacy Policy periodically. Any changes will be posted on this page with an updated effective date.
                    </p>
                  </section>

                  <section className="space-y-2 border-t border-theme-ink/20 pt-4 font-serif text-[11px] leading-relaxed">
                    <h3 className="font-serif text-sm font-bold text-theme-ink uppercase tracking-wider">11. Contact Us</h3>
                    <p className="leading-relaxed">If you have any questions regarding this Privacy Policy, please contact us.</p>
                    <div className="mt-2 bg-theme-paper-light border border-theme-ink/35 p-3 rounded space-y-0.5 text-theme-ink">
                      <strong className="text-theme-terracotta uppercase block text-[10px] mb-1">HOMELIKE Hostel Operations</strong>
                      <p><span className="text-theme-ink-light">Email:</span> support@homelike.com</p>
                      <p><span className="text-theme-ink-light">Phone:</span> +91 93418554493</p>
                      <p><span className="text-theme-ink-light">Address:</span> Royal Enclave, Near Main Bazaar, Bengaluru, India - 888889</p>
                    </div>
                  </section>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isTermsOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative w-full max-w-3xl max-h-[85vh] bg-theme-paper border-2 border-theme-ink rounded-xl shadow-[6px_6px_0px_var(--color-theme-ink)] flex flex-col overflow-hidden text-left"
            >
              {/* Halftone print pattern overlay */}
              <div className="absolute inset-0 halftone-bg pointer-events-none" />

              {/* Modal Header */}
              <div className="relative z-10 px-6 py-4 bg-theme-paper-light border-b border-theme-ink flex justify-between items-center shrink-0">
                <div className="flex items-center space-x-3">
                  <span className="hanko-stamp text-[10px] py-0.5 px-2 rotate-2 bg-theme-sage/10 text-theme-sage border-theme-sage shrink-0">
                    SECURED PROTOCOL
                  </span>
                  <h2 className="font-serif text-lg font-black text-theme-ink leading-none">
                    TERMS OF USE
                  </h2>
                </div>
                <button
                  onClick={() => setIsTermsOpen(false)}
                  className="p-1 rounded-full border border-theme-ink bg-theme-terracotta hover:bg-theme-sage hover:text-theme-paper transition-all duration-200 hover:rotate-90 shadow-[1px_1px_0px_var(--color-theme-ink)] hover:shadow-none cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="relative z-10 p-6 overflow-y-auto font-sans text-xs text-theme-ink-light space-y-4 scrollbar-thin scrollbar-thumb-theme-ink scrollbar-track-transparent">
                <div className="border-b border-theme-ink/10 pb-4 mb-4 font-mono text-[12px] text-theme-sage">
                  <span>EFFECTIVE DATE: JULY 10, 2026</span>
                </div>
                
                <p className="leading-relaxed">
                  Welcome to <strong>HOMELIKE</strong>. By accessing or using our website, mobile application, or hostel services, you agree to comply with these Terms of Use. Please read them carefully before using our services.
                </p>

                <div className="space-y-4">
                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">1. Acceptance of Terms</h3>
                    <p className="leading-relaxed">
                      By accessing or using HOMELIKE's services, you confirm that you have read, understood, and agreed to these Terms of Use. If you do not agree, please refrain from using our services.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">2. Eligibility</h3>
                    <p className="leading-relaxed">To use our services, you must:</p>
                    <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                      <li>Be at least 18 years of age or have the consent of a parent or legal guardian.</li>
                      <li>Provide accurate and complete information during registration or booking.</li>
                      <li>Comply with all applicable laws and hostel regulations.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">3. Bookings and Reservations</h3>
                    <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                      <li>All bookings are subject to room availability.</li>
                      <li>Booking confirmations are issued only after successful payment or confirmation, where applicable.</li>
                      <li>Guests are responsible for providing accurate booking information.</li>
                      <li>HOMELIKE reserves the right to refuse or cancel bookings in exceptional circumstances.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">4. Payments</h3>
                    <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                      <li>All fees must be paid using the approved payment methods available on the platform.</li>
                      <li>Prices are subject to change without prior notice.</li>
                      <li>Refunds and cancellations are governed by the applicable cancellation policy.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">5. Resident Responsibilities</h3>
                    <p className="leading-relaxed">Residents agree to:</p>
                    <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                      <li>Respect hostel staff, fellow residents, and visitors.</li>
                      <li>Maintain cleanliness in private and shared spaces.</li>
                      <li>Avoid damaging hostel property.</li>
                      <li>Follow safety guidelines and hostel rules.</li>
                      <li>Use hostel facilities responsibly.</li>
                    </ul>
                    <p className="italic text-[10px] text-theme-ink-light/80 mt-1">
                      Any intentional damage to hostel property may result in additional charges.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">6. Prohibited Activities</h3>
                    <p className="leading-relaxed">Users must not:</p>
                    <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                      <li>Engage in illegal or fraudulent activities.</li>
                      <li>Disturb other residents through disruptive behavior.</li>
                      <li>Misuse hostel facilities or equipment.</li>
                      <li>Upload harmful software, viruses, or malicious content to our platform.</li>
                      <li>Attempt unauthorized access to our systems or accounts.</li>
                    </ul>
                    <p className="italic text-[10px] text-theme-ink-light/80 mt-1">
                      Violation of these rules may result in suspension or termination of services.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">7. Intellectual Property</h3>
                    <p className="leading-relaxed">
                      All content on the HOMELIKE website and application, including text, images, logos, graphics, and software, is the property of HOMELIKE or its licensors and is protected by applicable intellectual property laws.
                    </p>
                    <p className="leading-relaxed">
                      You may not copy, reproduce, distribute, or modify any content without prior written permission.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">8. Limitation of Liability</h3>
                    <p className="leading-relaxed">While we strive to provide reliable services, HOMELIKE shall not be liable for:</p>
                    <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                      <li>Temporary service interruptions.</li>
                      <li>Loss of personal belongings.</li>
                      <li>Delays caused by circumstances beyond our control.</li>
                      <li>Indirect, incidental, or consequential damages arising from the use of our services.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">9. Privacy</h3>
                    <p className="leading-relaxed">
                      Your use of our services is also governed by our Privacy Policy, which explains how we collect, use, and protect your personal information.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">10. Account Security</h3>
                    <p className="leading-relaxed">If you create an account, you are responsible for:</p>
                    <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                      <li>Maintaining the confidentiality of your login credentials.</li>
                      <li>All activities conducted under your account.</li>
                      <li>Notifying us immediately of any unauthorized access or security concerns.</li>
                    </ul>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">11. Service Availability</h3>
                    <p className="leading-relaxed">
                      We reserve the right to modify, suspend, or discontinue any part of our website, application, or services at any time without prior notice.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">12. Termination</h3>
                    <p className="leading-relaxed">
                      HOMELIKE reserves the right to suspend or terminate access to its services if a user violates these Terms of Use, applicable laws, or hostel policies.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">13. Changes to These Terms</h3>
                    <p className="leading-relaxed">
                      We may update these Terms of Use from time to time. Any changes will become effective upon publication on our website or application. Continued use of our services constitutes acceptance of the updated terms.
                    </p>
                  </section>

                  <section className="space-y-2">
                    <h3 className="font-serif text-sm font-bold text-theme-ink">14. Governing Law</h3>
                    <p className="leading-relaxed">
                      These Terms of Use shall be governed by and interpreted in accordance with the laws of India, without regard to conflict of law principles.
                    </p>
                  </section>

                  <section className="space-y-2 border-t border-theme-ink/20 pt-4 font-serif text-[11px] leading-relaxed">
                    <h3 className="font-serif text-sm font-bold text-theme-ink uppercase tracking-wider">15. Contact Us</h3>
                    <p className="leading-relaxed">If you have any questions regarding these Terms of Use, please contact us.</p>
                    <div className="mt-2 bg-theme-paper-light border border-theme-ink/35 p-3 rounded space-y-0.5 text-theme-ink">
                      <strong className="text-theme-violet uppercase block text-[10px] mb-1">HOMELIKE Hostel Operations</strong>
                      <p><span className="text-theme-ink-light">Email:</span> support@homelike.com</p>
                      <p><span className="text-theme-ink-light">Phone:</span> +91 93418554493</p>
                      <p><span className="text-theme-ink-light">Address:</span> Royal Enclave, Near Main Bazaar, Bengaluru, India - 888889</p>
                    </div>
                  </section>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
