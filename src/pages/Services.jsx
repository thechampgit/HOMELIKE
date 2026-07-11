import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wifi, ShieldCheck, RefreshCw, BookOpen, Dumbbell, Coffee, Check, Radio,
  X, ChevronLeft, ChevronRight, Image as ImageIcon
} from 'lucide-react';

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

export default function Services() {
  const [galleryType, setGalleryType] = useState(null); // 'tea' | 'fitness' | 'study' | null
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const TEA_IMAGES = [
    { src: '/tea_lounge_3.jpg', caption: 'Earthy ceramic pots and cups in the cozy lounge dining alcove.' },
    { src: '/tea_lounge_2.jpg', caption: 'Glass teapots with fresh herbs and infusion on bamboo trays.' },
    { src: '/tea_lounge_1.jpg', caption: 'Polished clay teapot and tea cup on warm cedar table.' },
    { src: '/tea_lounge_4.jpg', caption: 'Relaxing study snack: freshly baked cookies and iced tea terminal.' }
  ];

  const FITNESS_IMAGES = [
    { src: '/fitness_1.jpg', caption: 'Modern glass-walled shipping container Dojo gym set in lush green gardens.' },
    { src: '/fitness_2.jpg', caption: 'Premium Swedish Eleiko competition barbell weight plates and lifting shoes.' }
  ];

  const STUDY_IMAGES = [
    { src: '/study_1.jpg', caption: 'Warm timber study desks under minimalist disk lighting arrays with bookshelves.' },
    { src: '/study_2.jpg', caption: 'Window-side reading counter with comfortable seating pads and green planters.' },
    { src: '/study_3.jpg', caption: 'Grand circular bookshelf columns and spiral staircases draped in ivy vines.' },
    { src: '/study_4.jpg', caption: 'Spacious study hall featuring beanbags and modern wood paneled bookshelves.' }
  ];

  const activeImages = galleryType === 'tea' ? TEA_IMAGES : galleryType === 'fitness' ? FITNESS_IMAGES : STUDY_IMAGES;
  const activeTitle = galleryType === 'tea' ? 'Tea Lounge & Culinary Gallery' : galleryType === 'fitness' ? 'Fitness & Zen Dojo Gallery' : 'Silent Study Lounges Gallery';
  const activeIcon = galleryType === 'tea' ? Coffee : galleryType === 'fitness' ? Dumbbell : BookOpen;
  const activeLabel = galleryType === 'tea' ? 'TEA & CULINARY' : galleryType === 'fitness' ? 'FITNESS & ZEN' : 'SILENT STUDY';

  const coreServices = [
     {
      title: 'Tea & Culinary Station',
      desc: 'Healthy, locally prepared diet options coordinated by our on-site culinary crew. Smart coffee machinery is accessible around the clock.',
      Icon: Coffee,
      color: 'text-theme-mustard',
      specs: ['Organic Tea Pantry', 'Diet Plan Catering', '24/7 Coffee Machine'],
      stamp: 'OPEN'
    },
     {
      title: 'Silent Study Lounges',
      desc: 'Quiet rooms configured for deep research work. Equipped with ergonomic seating, paper partition dividers, and secondary power.',
      Icon: BookOpen,
      color: 'text-theme-terracotta',
      specs: ['Ergonomic Seating', 'Shoji Dividers', '24/7 Silent Policy'],
      stamp: 'QUIET'
    },
    {
      title: 'Fitness & Zen Dojo',
      desc: 'Quiet training room featuring tatami workout mats, free weights, and cardio decks. Monitored ventilation ensures optimal air quality.',
      Icon: Dumbbell,
      color: 'text-theme-sage',
      specs: ['Tatami Workout Deck', 'Air Quality Loop', 'Dumbbell Selection'],
      stamp: 'ACTIVE'
    },
    {
      title: 'Matcha Fiber Internet',
      desc: 'Isolated high-speed lines with built-in backup circuits. Complete coverage throughout private suites, tea gardens, and study cells.',
      Icon: Wifi,
      color: 'text-theme-terracotta',
      specs: ['10 Gbps Node Backbone', 'Isolated Client LAN', 'Automatic Grid Failover'],
      stamp: 'ONLINE'
    },
    {
      title: 'NFC Lock Security',
      desc: 'No heavy iron keys. Access suites, private desks, laundry cabinets, and mail storage vaults via secure contactless keycards.',
      Icon: ShieldCheck,
      color: 'text-theme-sage',
      specs: ['Cryptographic Keys', 'Biometric Backups', 'Audit Log Access'],
      stamp: 'SECURED'
    },
    {
      title: 'Automated Wash House',
      desc: 'High-capacity washer and dryer units connected directly to the resident dashboard. Check machine availability status remotely.',
      Icon: RefreshCw,
      color: 'text-theme-mustard',
      specs: ['IoT Queue Status', 'NFC Payment Sync', 'Express Steam Cycle'],
      stamp: 'ACTIVE'
    }
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="absolute inset-0 scrapbook-grid opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        
        {/* Page Header */}
        <div className="text-left space-y-4 max-w-3xl mb-16 border-b-2 border-theme-ink pb-6">
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2">
            <span className="hanko-stamp text-[10px] py-0.5 px-2">CHAPTER 02</span>
            <span className="font-serif text-xs font-bold text-theme-mustard uppercase tracking-widest">
              — Utilities Register
            </span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants} 
            className="text-4xl sm:text-5xl font-serif font-black text-theme-text-light leading-none"
          >
            Smart <span className="text-theme-terracotta underline decoration-wavy decoration-2 underline-offset-4">Residency Services</span>
          </motion.h1>
          
          <motion.p 
            variants={itemVariants} 
            className="text-sm sm:text-base text-theme-mustard font-medium leading-relaxed pt-2"
          >
            We remove the complexity of renting by providing fully integrated utilities, high-speed networks, and safety systems.
          </motion.p>
        </div>

        {/* Diagnostic ledger (Inspiration: NRG Data center but styled like a guidebook register) */}
        <motion.section 
          variants={itemVariants} 
          className="paper-sheet rounded-lg p-6 sm:p-8 mb-16 text-left relative overflow-hidden"
        >
          <div className="absolute inset-0 halftone-bg pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 pb-4 border-b border-theme-ink/30 relative">
            <div className="space-y-1">
              <h2 className="text-lg font-serif font-black text-theme-ink flex items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-theme-sage mr-2 animate-pulse" />
                Live Service Status Ledger
              </h2>
              <p className="text-xs text-theme-ink-light font-sans font-medium">Real-time status updates of active utility zones across HOMELIKE.</p>
            </div>
            <div className="flex space-x-4 text-[10px] font-serif font-bold text-theme-ink-light">
              <span className="flex items-center text-theme-sage">
                ● 6 NODES ONLINE
              </span>
              <span>|</span>
              <span className="text-theme-terracotta">0 BLOCKED CIRCUITS</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 font-serif text-xs font-bold text-theme-ink-light relative">
            {[
              { label: 'POWER GRID', val: 'UPS Balanced', detail: 'Uptime: 99.99%', color: 'text-theme-sage' },
              { label: 'HEATING LOOP', val: 'Thermostats Active', detail: 'Temp: 21°C', color: 'text-theme-sage' },
              { label: 'SUITE NETWORK', val: '1.2ms Latency', detail: 'Throughput: Max', color: 'text-theme-sage' },
              { label: 'ACCESS CONTROL', val: 'Hanko NFC Active', detail: 'Secured: AES-256', color: 'text-theme-sage' },
            ].map((item, idx) => (
              <div key={idx} className="p-4 bg-theme-paper-light border border-theme-ink rounded space-y-1 shadow-[2px_2px_0px_var(--color-theme-ink)]">
                <span className="text-[10px] text-theme-terracotta block uppercase tracking-wider">{item.label}</span>
                <span className="text-theme-ink block">{item.val}</span>
                <span className={`${item.color} flex items-center text-[10px] pt-1`}>
                  ✓ {item.detail}
                </span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Services Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coreServices.map((service, index) => {
            const Icon = service.Icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="bg-theme-paper border border-theme-ink p-8 rounded-lg text-left flex flex-col justify-between shadow-[4px_4px_0px_var(--color-theme-ink)] hover:shadow-[6px_6px_0px_var(--color-theme-ink)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 halftone-bg pointer-events-none" />
                <div className="space-y-6 relative">
                  
                  {/* Icon & Stamp */}
                  <div className="flex justify-between items-start">
                    <div className="w-10 h-10 rounded-full border border-theme-ink flex items-center justify-center bg-theme-paper-light">
                      <Icon className={`w-5 h-5 ${service.color}`} />
                    </div>
                    <span className="hanko-stamp-green text-[8px] py-0.5 px-1.5 rotate-6">
                      {service.stamp}
                    </span>
                  </div>
                  
                  {/* Title & Desc */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-serif font-black text-theme-ink">{service.title}</h3>
                    <p className="text-xs sm:text-sm text-theme-ink-light leading-relaxed font-sans font-medium">{service.desc}</p>
                  </div>
                </div>

                {/* Specs check items */}
                <div className="pt-6 mt-6 border-t border-theme-ink/15 flex justify-between items-end relative">
                  <div className="space-y-2">
                    {service.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-center text-xs text-theme-ink font-serif font-bold">
                        <Check className="w-3.5 h-3.5 mr-2 text-theme-sage stroke-[3]" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>

                  {(service.title === 'Tea & Culinary Station' || service.title === 'Fitness & Zen Dojo' || service.title === 'Silent Study Lounges') && (
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentImageIndex(0);
                        setGalleryType(
                          service.title === 'Tea & Culinary Station' 
                            ? 'tea' 
                            : service.title === 'Fitness & Zen Dojo' 
                            ? 'fitness' 
                            : 'study'
                        );
                      }}
                      className="flex items-center space-x-1.5 px-3 py-1.5 bg-theme-terracotta hover:bg-theme-terracotta-dark text-theme-paper text-[10px] font-serif font-black uppercase tracking-wider rounded border border-theme-ink shadow-[2px_2px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_var(--color-theme-ink)] transition-all cursor-pointer select-none"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>View Gallery</span>
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </section>

      </div>

      {/* Gallery Modal rendered via portal to prevent stacking/z-index issues with background layout or footer */}
      {createPortal(
        <AnimatePresence>
          {galleryType && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={() => setGalleryType(null)}
                className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
              />

              {/* Modal Content Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-theme-paper border-ink-double rounded-lg w-full max-w-2xl p-6 sm:p-8 relative z-10 text-left shadow-2xl overflow-hidden"
              >
                {/* Halftone BG Pattern */}
                <div className="absolute inset-0 halftone-bg pointer-events-none opacity-10" />

                {/* Close Button */}
                <button
                  onClick={() => setGalleryType(null)}
                  className="absolute top-4 right-4 text-theme-ink-light hover:text-theme-terracotta border border-theme-ink/20 hover:border-theme-terracotta p-1.5 rounded transition-colors cursor-pointer z-20 bg-theme-paper/80"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Header */}
                <div className="border-b-2 border-theme-ink pb-4 mb-6 relative z-10 flex justify-between items-end pr-10">
                  <div>
                    <span className="text-[9px] font-serif font-bold text-theme-terracotta uppercase tracking-widest">{activeLabel} GALLERY</span>
                    <h3 className="text-xl font-serif font-black text-theme-ink">{activeTitle}</h3>
                  </div>
                </div>

                {/* Image & Slider Container */}
                <div className="relative aspect-video sm:aspect-[16/9] w-full rounded border border-theme-ink overflow-hidden bg-theme-bg shadow-inner z-10">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentImageIndex}
                      src={activeImages[currentImageIndex]?.src}
                      alt={activeImages[currentImageIndex]?.caption}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full object-contain bg-black/95"
                    />
                  </AnimatePresence>

                  {/* Left/Right Buttons */}
                  <button
                    type="button"
                    onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? activeImages.length - 1 : prev - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-theme-paper/90 border border-theme-ink flex items-center justify-center text-theme-ink hover:bg-theme-terracotta hover:text-theme-paper hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer shadow-md"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentImageIndex((prev) => (prev === activeImages.length - 1 ? 0 : prev + 1))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-theme-paper/90 border border-theme-ink flex items-center justify-center text-theme-ink hover:bg-theme-terracotta hover:text-theme-paper hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer shadow-md"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Counter Badge */}
                  <span className="absolute top-3 left-3 bg-black/60 text-white font-mono text-[10px] px-2 py-0.5 rounded border border-white/20">
                    {currentImageIndex + 1} / {activeImages.length}
                  </span>
                </div>

                {/* Caption Section */}
                <div className="mt-4 p-4 bg-theme-paper-light border border-theme-ink rounded relative z-10 flex items-start space-x-3">
                  <div className="w-8 h-8 rounded bg-theme-terracotta/10 border border-theme-terracotta/20 flex items-center justify-center text-theme-terracotta shrink-0 mt-0.5">
                    {React.createElement(activeIcon, { className: "w-4 h-4" })}
                  </div>
                  <div>
                    <span className="text-[9px] font-serif font-black text-theme-terracotta uppercase tracking-wider block">CAPTION REGISTRY</span>
                    <p className="text-xs text-theme-ink font-sans font-medium leading-relaxed mt-0.5">
                      {activeImages[currentImageIndex]?.caption}
                    </p>
                  </div>
                </div>

                {/* Image Previews bar */}
                <div className="mt-4 flex items-center space-x-2 relative z-10 overflow-x-auto py-1">
                  {activeImages.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`relative w-16 h-10 rounded border overflow-hidden shrink-0 transition-all ${
                        idx === currentImageIndex ? 'border-2 border-theme-terracotta scale-105 shadow-md' : 'border-theme-ink/30 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img.src} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </motion.div>
  );
}
