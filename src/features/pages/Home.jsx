import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Compass, Award, Calendar } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } },
};

export default function Home({ introComplete = true }) {
  return (
    <motion.div
      key={introComplete ? 'intro-done' : 'intro-active'}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Background halftone layouts */}
      <div className="absolute inset-0 scrapbook-grid opacity-30 pointer-events-none" />

      {/* Decorative Autumn leaves floating in background - Scrapbook Photo Cards */}
      <div className="absolute top-20 right-10 w-44 p-1.5 bg-theme-paper-light border border-theme-ink shadow-md -rotate-6 opacity-75 hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-500 select-none pointer-events-none hidden lg:block z-0">
        <div className="border border-dashed border-theme-ink/30 p-1 flex flex-col items-center">
          <img src="/autumn_branch.jpg" alt="Autumn branch sketch" className="w-full object-contain mix-blend-multiply" />
          <span className="text-[7px] font-serif text-theme-ink-light tracking-widest uppercase mt-1">OAK LEAVES • 2026</span>
        </div>
      </div>
      <div className="absolute bottom-20 left-10 w-44 p-1.5 bg-theme-paper-light border border-theme-ink shadow-md rotate-6 opacity-75 hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-500 select-none pointer-events-none hidden lg:block z-0">
        <div className="border border-dashed border-theme-ink/30 p-1 flex flex-col items-center">
          <img src="/hanging_decor.jpg" alt="Workspace lounge sketch" className="w-full object-contain mix-blend-multiply" />
          <span className="text-[7px] font-serif text-theme-ink-light tracking-widest uppercase mt-1">STUDY CHAMBERS • 京都</span>
        </div>
      </div>
      
      {/* Main Booklet Hero */}
      <section className="max-w-6xl mx-auto mt-8 relative">
        {/* Shadow layer to simulate booklet depth */}
        <div className="absolute inset-0 bg-theme-shadow rounded-xl transform translate-x-3 translate-y-3 border border-theme-ink/30 -z-10" />

        {/* Paper Sheet wrapper */}
        <div className="paper-sheet rounded-xl p-8 sm:p-12 text-left relative overflow-hidden">
          {/* Halftone printed overlay inside card */}
          <div className="absolute inset-0 halftone-bg pointer-events-none" />

          {/* Book Header Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch relative z-10">
            {/* Left Page (Text Booklet) */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8 pr-0 lg:pr-6 border-r-0 lg:border-r border-dashed border-theme-ink/30">
              <div className="space-y-6">
                <motion.div variants={itemVariants} className="inline-flex items-center space-x-2">
                  <span className="hanko-stamp text-[10px] py-1 px-2.5 font-bold tracking-widest leading-none">
                    HOMELIKE 2026
                  </span>
                  <span className="font-serif text-s font-bold text-theme-ink-light italic">
                     "Find Your Home Away From Home"
                  </span>
                </motion.div>
                
                <motion.h1 
                  variants={itemVariants} 
                  className="text-4xl sm:text-5xl font-serif font-black text-theme-ink leading-tight tracking-tight"
                >
                  Because Every Student Deserves  <span className="text-theme-terracotta underline decoration-wavy decoration-2 underline-offset-4">THE BEST</span>
                </motion.h1>

                <motion.p 
                  variants={itemVariants} 
                  className="text-sm text-theme-ink-light leading-relaxed font-sans font-medium"
                >
                HOMELIKE creates a harmonious balance of comfort, community, and contemporary living, making every stay feel welcoming and effortless. Uncover a quiet, inspiring space configured for deep studies, collaborative building, and calm rest.
                </motion.p>
              </div>

              {/* Index ledger lines */}
              <div className="space-y-4 pt-4 border-t border-theme-ink/15 font-serif text-xs font-bold text-theme-ink-light">
                <div className="flex justify-between items-center border-b border-dashed border-theme-ink/20 pb-2">
                  <span className="flex items-center text-theme-ink">
                    <span className="text-[10px] text-theme-terracotta mr-2 font-mono">01.</span>
                    Study & Focus Lounges
                  </span>
                  <span>Page 14</span>
                </div>
                <div className="flex justify-between items-center border-b border-dashed border-theme-ink/20 pb-2">
                  <span className="flex items-center text-theme-ink">
                    <span className="text-[10px] text-theme-terracotta mr-2 font-mono">02.</span>
                    Sleep Capsule Pods
                  </span>
                  <span>Page 28</span>
                </div>
                <div className="flex justify-between items-center border-b border-dashed border-theme-ink/20 pb-2">
                  <span className="flex items-center text-theme-ink">
                    <span className="text-[10px] text-theme-terracotta mr-2 font-mono">03.</span>
                    Shared Kitchen & Cafe
                  </span>
                  <span>Page 39</span>
                </div>
              </div>

              <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
                <Link
                  to="/rooms"
                  className="px-5 py-3 bg-theme-terracotta hover:bg-theme-terracotta-dark text-theme-paper font-serif font-black text-xs uppercase tracking-widest rounded border border-theme-ink transition-all shadow-[3px_3px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_var(--color-theme-ink)]"
                >
                  View Suites Registry
                </Link>
                <Link
                  to="/about"
                  className="px-5 py-3 bg-transparent hover:bg-theme-ink/90 hover:text-theme-paper text-theme-ink font-serif font-black text-xs uppercase tracking-widest rounded border border-theme-ink transition-all"
                >
                  About Us
                </Link>
              </motion.div>
            </div>

            {/* Right Page (Woodblock shrine & Cozy study lounges) */}
            <motion.div 
              variants={itemVariants} 
              className="lg:col-span-5 flex flex-col justify-center relative min-h-[420px] lg:min-h-0 py-8 lg:py-0"
            >
              {/* Polaroid 1: Temple Illustration (Exterior) */}
              <div className="absolute top-4 right-2 sm:right-6 w-60 sm:w-64 bg-theme-paper-light border border-theme-ink p-3 rounded shadow-md rotate-2 hover:rotate-0 hover:scale-105 hover:z-30 transition-all duration-300 group z-10">
                <div className="absolute inset-0 halftone-bg pointer-events-none" />
                <div className="border border-theme-ink rounded overflow-hidden h-48 bg-theme-paper relative">
                  <img 
                    src="/tea_ceremony.jpg" 
                    alt="Tea ceremony setup" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 right-2 hanko-stamp text-[8px] py-0.5 px-1 rotate-12">
                   茶室
                  </div>
                </div>
                <div className="mt-3 flex justify-between items-center text-[9px] font-serif font-bold text-theme-ink-light">
                  <span className="flex items-center">
                    <Compass className="w-3 h-3 mr-1 text-theme-terracotta" />
                    TEA LOUNGE
                  </span>
                  <span className="hanko-stamp-green text-[7px] py-0.5 px-1.5 rotate-0">
                    EXTERIOR
                  </span>
                </div>
              </div>

              {/* Polaroid 2: Cozy Workspace (Interior - hanging_decor.jpg) */}
              <div className="absolute bottom-4 left-2 sm:left-6 w-56 sm:w-60 bg-theme-paper-light border border-theme-ink p-3 rounded shadow-md -rotate-3 hover:rotate-0 hover:scale-105 hover:z-30 transition-all duration-300 group z-20">
                <div className="absolute inset-0 halftone-bg pointer-events-none" />
                <div className="border border-theme-ink rounded overflow-hidden h-44 bg-theme-paper relative">
                  <img 
                    src="/cozy_lounge.jpg" 
                    alt="Cozy student study lounges" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 right-2 hanko-stamp text-[8px] py-0.5 px-1 rotate-6 bg-theme-terracotta/95">
                    印度第一
                  </div>
                </div>
                <div className="mt-3 flex justify-between items-center text-[9px] font-serif font-bold text-theme-ink-light">
                  <span className="flex items-center">
                    <BookOpen className="w-3 h-3 mr-1 text-theme-sage" />
                    COMFORT HAVEN
                  </span>
                  <span className="hanko-stamp-green text-[7px] py-0.5 px-1.5 rotate-0 bg-theme-sage/10 text-theme-sage border-theme-sage">
                    INTERIOR
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Stats Grid */}
      <section className="max-w-6xl mx-auto py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { val: '150+', label: 'Cozy Living Spaces', stamp: 'CAPACITY' },
            { val: '24/7', label: 'Quiet Workspaces', stamp: 'DEDICATED' },
            { val: '99.98%', label: 'Uptime Fiber Wi-Fi', stamp: 'HIGH SPEED' },
            { val: '100%', label: 'Secured Access', stamp: 'SECURE' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="bg-theme-paper border border-theme-ink p-6 rounded-lg text-left relative flex flex-col justify-between shadow-[4px_4px_0px_var(--color-theme-ink)]"
            >
              <div className="absolute inset-0 halftone-bg pointer-events-none" />
              <div className="space-y-2 relative">
                <span className="hanko-stamp text-[9px] py-0.5 px-1.5 mb-2 rotate-0  ">
                  {stat.stamp}
                </span>
                <h4 className="text-3xl font-serif font-black text-theme-ink leading-none">
                  {stat.val}
                </h4>
              </div>
              <p className="text-s font-serif font-bold text-theme-ink-light mt-4 relative">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core Design Pillars */}
      <section className="max-w-6xl mx-auto py-12">
        <div className="text-left space-y-3 mb-16 border-b-2 border-theme-ink pb-4">
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-theme-text-light">
            Traditional Ethos. Modern Function.
          </h2>
          <p className="text-xs sm:text-sm text-theme-mustard font-serif font-bold tracking-widest uppercase">
            — The HOMELIKE Living Protocol
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Comfort meets Style',
              desc: 'Our rooms blend contemporary design with cozy aesthetics, featuring warm ambient lighting & elegant furnishings crafted to support restful nights, productive days, and a truly home-like living experience.',
              icon: Compass,
              color: 'text-theme-terracotta',
            },
            {
              title: 'Scholar Collaboration',
              desc: 'Meet builders and creators in dedicated study spaces. Share ideas in the tea lounge, or build next-gen projects side-by-side.',
              icon: BookOpen,
              color: 'text-theme-sage',
            },
            {
              title: 'Frictionless Residency',
              desc: 'Register nodes, sync access keycards, order laundry cycles, and contact support officers directly from a unified offline-first digital ledger.',
              icon: Award,
              color: 'text-theme-mustard',
            },
          ].map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                className="bg-theme-paper border-ink-thin p-8 rounded-lg text-left flex flex-col justify-between shadow-[4px_4px_0px_var(--color-theme-ink)] hover:shadow-[6px_6px_0px_var(--color-theme-ink)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 halftone-bg pointer-events-none" />
                <div className="relative">
                  <div className="w-10 h-10 rounded-full border border-theme-ink flex items-center justify-center mb-6 bg-theme-paper-light">
                    <Icon className={`w-5 h-5 ${feat.color}`} />
                  </div>
                  <h3 className="text-xl font-serif font-black text-theme-ink mb-3">
                    {feat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-theme-ink-light leading-relaxed font-sans font-medium">
                    {feat.desc}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-theme-ink/10 flex items-center text-xs font-serif font-bold text-theme-terracotta hover:underline cursor-pointer relative">
                  <span>Section Details</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA Booklet Banner */}
      <section className="max-w-4xl mx-auto py-16 relative">
        <div className="absolute inset-0 bg-theme-shadow rounded-xl transform translate-x-2 translate-y-2 border border-theme-ink/30 -z-10" />
        <div className="paper-sheet rounded-xl p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 halftone-bg pointer-events-none" />
          
          <div className="max-w-xl mx-auto space-y-6 relative z-10">
            <h2 className="text-3xl font-serif font-black text-theme-ink">
              Reserve Your Living Space
            </h2>
            <p className="text-xs sm:text-sm text-theme-ink-light font-sans font-medium">
              Spaces are allocated by cohort cycles. Reserve your access key early to secure room placement.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link
                to="/rooms"
                className="px-6 py-3 bg-theme-terracotta hover:bg-theme-terracotta-dark text-theme-paper font-serif font-black text-xs uppercase tracking-widest rounded border border-theme-ink transition-all shadow-[3px_3px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_var(--color-theme-ink)]"
              >
                Select Living Room
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 bg-transparent hover:bg-theme-ink/90 hover:text-theme-paper text-theme-ink font-serif font-black text-xs uppercase tracking-widest rounded border border-theme-ink transition-all"
              >
                Inquire Desk
              </Link>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
