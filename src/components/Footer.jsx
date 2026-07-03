import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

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
      <div className="absolute top-10 right-1/10 w-24 h-24 rounded border-4 border-dashed border-theme-terracotta/20 flex items-center justify-center -rotate-12 select-none transition-all duration-700 hover:rotate-6 hover:scale-105 hover:border-theme-terracotta/40 cursor-help z-10">
        <span className="font-serif font-black text-xs text-theme-terracotta/20 tracking-widest text-center">
          JAPAN<br />EDITION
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
                GITHUB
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
                <a
                  href="#"
                  className="group relative pb-0.5 hover:text-theme-terracotta transition-colors flex items-center justify-between font-serif font-bold after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-theme-terracotta hover:after:w-full after:transition-all after:duration-300"
                >
                  <span>Resident Handbook</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-theme-ink/10 group-hover:bg-theme-terracotta group-hover:text-theme-paper text-theme-ink font-mono font-normal transition-colors">PDF</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="relative pb-0.5 hover:text-theme-terracotta transition-colors block after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-theme-terracotta hover:after:w-full after:transition-all after:duration-300 w-fit font-serif font-bold"
                >
                  Shared Kitchen Guide
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="relative pb-0.5 hover:text-theme-terracotta transition-colors block after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-theme-terracotta hover:after:w-full after:transition-all after:duration-300 w-fit font-serif font-bold"
                >
                  Quiet Hours Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="relative pb-0.5 hover:text-theme-terracotta transition-colors block after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-theme-terracotta hover:after:w-full after:transition-all after:duration-300 w-fit font-serif font-bold"
                >
                  Safety Protocols
                </a>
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
            &copy; {new Date().getFullYear()} HOMELIKE INC. TOKYO CLUSTER. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-6">
            <a
              href="#"
              className="relative pb-0.5 hover:text-theme-terracotta transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-theme-terracotta hover:after:w-full after:transition-all after:duration-300"
            >
              PRIVACY POLICY
            </a>
            <a
              href="#"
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
    </footer>
  );
}
