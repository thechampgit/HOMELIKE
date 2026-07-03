import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, ShieldCheck, RefreshCw, BookOpen, Dumbbell, Coffee, Check, Radio } from 'lucide-react';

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
  const coreServices = [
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
      title: 'Tea & Culinary Station',
      desc: 'Healthy, locally prepared diet options coordinated by our on-site culinary crew. Smart coffee machinery is accessible around the clock.',
      Icon: Coffee,
      color: 'text-theme-mustard',
      specs: ['Organic Tea Pantry', 'Diet Plan Catering', '24/7 Coffee Machine'],
      stamp: 'OPEN'
    },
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
            Streamlined <span className="text-theme-terracotta underline decoration-wavy decoration-2 underline-offset-4">Residency Services</span>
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
                <div className="pt-6 mt-6 border-t border-theme-ink/15 space-y-2 relative">
                  {service.specs.map((spec, sIdx) => (
                    <div key={sIdx} className="flex items-center text-xs text-theme-ink font-serif font-bold">
                      <Check className="w-3.5 h-3.5 mr-2 text-theme-sage stroke-[3]" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </section>

      </div>
    </motion.div>
  );
}
