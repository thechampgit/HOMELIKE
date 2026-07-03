import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Compass, Shield, Users, Radio, ArrowRight } from 'lucide-react';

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

export default function About() {
  const values = [
    {
      title: 'Structural Zen',
      desc: 'We structure rooms like micro-retreats, ensuring physical isolation, quiet environments, and minimalist wood architectures.',
      icon: Compass,
      color: 'text-theme-terracotta',
    },
    {
      title: 'Resident Ledger',
      desc: 'Connect with authors, developers, and designers. Our shared tea halls are community nodes for cohort collaborations.',
      icon: Users,
      color: 'text-theme-sage',
    },
    {
      title: 'Encrypted Retreat',
      desc: 'Security is invisible. Physical access is secured with hardware-level cryptographic keycards styled as custom Hanko seals.',
      icon: Shield,
      color: 'text-theme-mustard',
    },
  ];

  const milestones = [
    {
      year: '2024',
      title: 'Node Alpha Launch',
      desc: 'Pioneered our first 50-capsule prototype cluster in Tokyo, proving quiet layouts increase researcher focus by 40%.',
    },
    {
      year: '2025',
      title: 'Kyoto Heritage Node',
      desc: 'Scaled to a historical tea-district warehouse. Restored original timber framing while integrating high-speed connectivity.',
    },
    {
      year: '2026',
      title: 'Guidebook OS Integration',
      desc: 'Unified residency booking, key sync, and local community notice boards under a single print-inspired guest ledger app.',
    },
  ];

  const team = [
    {
      name: 'Dr. Evelyn Vance',
      role: 'Founding Architect',
      bio: 'Ex-industrial space designer. Reimagines traditional timber framing for modular micro-housing.',
      initials: 'EV',
      stampStyle: 'border-theme-terracotta text-theme-terracotta bg-theme-terracotta/5',
    },
    {
      name: 'Marcus Chen',
      role: 'Residency Director',
      bio: 'Pioneered co-living community models in Tokyo, specialized in student cohort logistics.',
      initials: 'MC',
      stampStyle: 'border-theme-sage text-theme-sage bg-theme-sage/5',
    },
    {
      name: 'Aria Sterling',
      role: 'Operations Desk Lead',
      bio: 'Coordinates security protocols, offline-first digital ledgers, and site logistics.',
      initials: 'AS',
      stampStyle: 'border-theme-mustard text-theme-mustard bg-theme-mustard/5',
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

      {/* Decorative Background Sketch Cards */}
      <div className="absolute top-26 right-0 w-44 p-1.5 bg-theme-paper-light border border-theme-ink shadow-md rotate-11 opacity-75 hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-500 select-none pointer-events-none hidden xl:block z-0">
        <div className="border border-dashed border-theme-ink/30 p-1 flex flex-col items-center">
          <img src="/autumn_branch.jpg" alt="Autumn branch sketch" className="w-full object-contain mix-blend-multiply" />
          <span className="text-[7px] font-serif text-theme-ink-light tracking-widest uppercase mt-1">HERITAGE GARDENS</span>
        </div>
      </div>
      <div className="absolute top-1/2 right-8 -translate-y-1/2 w-44 p-1.5 bg-theme-paper-light border border-theme-ink shadow-md -rotate-3 opacity-75 hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-500 select-none pointer-events-none hidden xl:block z-0">
        <div className="border border-dashed border-theme-ink/30 p-1 flex flex-col items-center">
          <img src="/hanging_decor.jpg" alt="Workspace lounge sketch" className="w-full object-contain mix-blend-multiply" />
          <span className="text-[7px] font-serif text-theme-ink-light tracking-widest uppercase mt-1">LOUNGE RETREAT</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        
        {/* Page Header */}
        <div className="text-left space-y-4 max-w-3xl mb-16 border-b-2 border-theme-ink pb-6">
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2">
            <span className="hanko-stamp text-[10px] py-0.5 px-2">CHAPTER 01</span>
            <span className="font-serif text-xs font-bold text-theme-mustard uppercase tracking-widest">
              — Origin Registry
            </span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants} 
            className="text-4xl sm:text-5xl font-serif font-black text-theme-text-light leading-none"
          >
            We curate quiet spaces for <span className="text-theme-terracotta underline decoration-wavy decoration-2 underline-offset-4">focus & study</span>.
          </motion.h1>
          
          <motion.p 
            variants={itemVariants} 
            className="text-sm sm:text-base text-theme-mustard font-medium leading-relaxed pt-2"
          >
            HOMELIKE designs physical environments that balance quiet research, modular living, and structured cohort collaboration.
          </motion.p>
        </div>

        {/* Story Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-24">
          {/* Left Text */}
          <motion.div variants={itemVariants} className="lg:col-span-6 space-y-6 text-left text-theme-text-light flex flex-col justify-between">
            <div className="space-y-6">
              <h2 className="text-2xl font-serif font-black text-theme-text-light border-b border-theme-ink pb-3 flex items-center">
                <BookOpen className="w-5 h-5 mr-3 text-theme-terracotta" />
                The Handbook Philosophy
              </h2>
              <p className="text-xs sm:text-sm text-theme-mustard/90 leading-relaxed font-sans font-medium">
                Modern student housing is often loud, crowded, and administratively complex. HOMELIKE was conceived as a corrective. We look at housing as a tool for study, designing each room to function like a quiet library cell.
              </p>
              <p className="text-xs sm:text-sm text-theme-mustard/90 leading-relaxed font-sans font-medium">
                Our structures utilize lightweight modular timber screens, warm paper panel texturing, and isolated workspaces. Residents can lock out distractions and sync entirely into their work.
              </p>
            </div>

            {/* Cute Daruma Sticker stamp illustration at the bottom left */}
            <div className="border border-theme-ink/80 rounded bg-theme-paper-light p-3 rotate-[-2deg] flex items-center space-x-4 shadow-[3px_3px_0px_var(--color-theme-ink)] max-w-sm mt-6">
              <div className="w-16 h-16 rounded overflow-hidden border border-theme-ink shrink-0 bg-theme-paper">
                <img src="/daruma_pattern.png" alt="Daruma pattern decoration" className="w-full h-full object-cover scale-110" />
              </div>
              <div className="text-left font-serif text-[10px] font-bold text-theme-ink-light leading-snug">
                <span className="text-theme-terracotta block font-black uppercase text-[9px] tracking-wider mb-0.5">RESIDENT FOCUS LEDGER</span>
                “Fall seven times, stand up eight.” Keep pushing and building.
              </div>
            </div>
          </motion.div>

          {/* Right Polaroid Value Grid */}
          <motion.div variants={itemVariants} className="lg:col-span-6 relative">
            <div className="paper-sheet rounded-lg p-6 rotate-[-1deg] text-left relative h-full flex flex-col justify-between">
              <div className="absolute inset-0 halftone-bg pointer-events-none" />
              <div className="absolute top-4 right-4 hanko-stamp text-[8px] py-0.5 px-1.5 rotate-12">
                VALUES
              </div>
              
              <div className="space-y-6">
                <h3 className="font-serif text-sm font-black uppercase tracking-widest text-theme-ink pb-2 border-b border-theme-ink/20">
                  Ethical Codes
                </h3>
                {values.map((val, idx) => {
                  const Icon = val.icon;
                  return (
                    <div key={idx} className="flex items-start space-x-4">
                      <div className="w-9 h-9 rounded-full border border-theme-ink flex items-center justify-center shrink-0 bg-theme-paper-light">
                        <Icon className={`w-4.5 h-4.5 ${val.color}`} />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-serif font-black text-theme-ink">{val.title}</h4>
                        <p className="text-xs text-theme-ink-light leading-relaxed font-sans font-medium">{val.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Milestones timeline */}
        <section className="mb-24 relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-theme-ink hidden md:block" />
          <div className="text-left max-w-2xl space-y-2 mb-16 border-b border-theme-ink/30 pb-3">
            <h2 className="text-2xl font-serif font-black text-theme-text-light">Historical Log</h2>
            <p className="text-xs text-theme-mustard font-serif font-bold uppercase tracking-wider">— Milestone Ledger</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 text-left">
            {milestones.map((step, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-theme-paper border border-theme-ink p-6 rounded-lg shadow-[4px_4px_0px_var(--color-theme-ink)] flex flex-col justify-between"
              >
                <div className="absolute inset-0 halftone-bg pointer-events-none" />
                <div className="relative">
                  <div className="inline-block px-2 py-0.5 rounded bg-theme-terracotta text-theme-paper font-serif text-[10px] font-black tracking-widest mb-4 border border-theme-ink shadow-[1px_1px_0px_var(--color-theme-ink)]">
                    {step.year}
                  </div>
                  <h3 className="text-base font-serif font-black text-theme-ink mb-2">{step.title}</h3>
                  <p className="text-xs text-theme-ink-light leading-relaxed font-sans font-medium">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Team roster */}
        <section className="relative">
          <div className="text-left max-w-2xl space-y-2 mb-16 border-b border-theme-ink/30 pb-3">
            <h2 className="text-2xl font-serif font-black text-theme-text-light">Operations Council</h2>
            <p className="text-xs text-theme-mustard font-serif font-bold uppercase tracking-wider">— Council Ledger</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {team.map((member, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="bg-theme-paper border border-theme-ink p-6 rounded-lg shadow-[4px_4px_0px_var(--color-theme-ink)] flex flex-col justify-between"
              >
                <div className="absolute inset-0 halftone-bg pointer-events-none" />
                <div className="space-y-4 relative">
                  {/* Stamp initials */}
                  <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-serif font-black text-sm tracking-tighter ${member.stampStyle} -rotate-6`}>
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="text-base font-serif font-black text-theme-ink">{member.name}</h3>
                    <p className="text-[10px] font-serif font-bold text-theme-terracotta tracking-widest uppercase mt-0.5">{member.role}</p>
                  </div>
                  <p className="text-xs text-theme-ink-light leading-relaxed font-sans font-medium">
                    {member.bio}
                  </p>
                </div>
                
                <div className="pt-4 border-t border-theme-ink/15 mt-6 flex justify-between items-center text-[10px] font-serif font-bold text-theme-ink-light relative">
                  <span>REGIONAL KEY SYNC</span>
                  <span className="text-theme-terracotta hover:underline cursor-pointer flex items-center">
                    Ledger
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
        
      </div>
    </motion.div>
  );
}
