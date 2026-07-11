import React from 'react';
import { motion } from 'framer-motion';
import { 
  Eye, Key, Flame, ShieldAlert, Users, 
  Sparkles, HeartHandshake, Compass, ShieldCheck 
} from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } },
};

export default function Safety() {
  const protocols = [
    {
      title: '24/7 Security Monitoring',
      desc: 'Our premises are equipped with round-the-clock CCTV surveillance and controlled entry points to ensure resident safety at all times.',
      Icon: Eye,
      color: 'text-theme-terracotta',
      stamp: 'MONITORED',
      stampStyle: 'border-theme-terracotta text-theme-terracotta bg-theme-terracotta/5'
    },
    {
      title: 'Secure Access Control',
      desc: 'Only authorized residents and registered visitors are allowed access through secure entry systems and identity verification.',
      Icon: Key,
      color: 'text-theme-sage',
      stamp: 'ENFORCED',
      stampStyle: 'border-theme-sage text-theme-sage bg-theme-sage/5'
    },
    {
      title: 'Fire Safety Measures',
      desc: 'The hostel is equipped with smoke detectors, fire extinguishers, emergency exits, and regularly inspected fire safety equipment.',
      Icon: Flame,
      color: 'text-theme-violet',
      stamp: 'COMPLIANT',
      stampStyle: 'border-theme-violet text-theme-violet bg-theme-violet/5'
    },
    {
      title: 'Emergency Response',
      desc: 'Clearly marked evacuation routes, emergency contact numbers, and trained staff ensure a quick and organized response during emergencies.',
      Icon: ShieldAlert,
      color: 'text-theme-mustard',
      stamp: 'READY',
      stampStyle: 'border-theme-mustard text-theme-mustard bg-theme-mustard/5'
    },
    {
      title: 'Visitor Management',
      desc: 'All visitors must register at the reception and follow designated visiting hours to maintain a safe and secure environment.',
      Icon: Users,
      color: 'text-theme-terracotta',
      stamp: 'REGISTERED',
      stampStyle: 'border-theme-terracotta text-theme-terracotta bg-theme-terracotta/5'
    },
    {
      title: 'Health & Hygiene Standards',
      desc: 'Regular cleaning, sanitation of common areas, and routine maintenance help provide a healthy and comfortable living space.',
      Icon: Sparkles,
      color: 'text-theme-sage',
      stamp: 'SANITIZED',
      stampStyle: 'border-theme-sage text-theme-sage bg-theme-sage/5'
    },
    {
      title: 'Resident Support',
      desc: 'Our management team is available to assist residents with safety concerns, emergencies, or maintenance issues whenever needed.',
      Icon: HeartHandshake,
      color: 'text-theme-violet',
      stamp: '24/7 SUPPORT',
      stampStyle: 'border-theme-violet text-theme-violet bg-theme-violet/5'
    },
    {
      title: 'Community Guidelines',
      desc: 'Residents are expected to respect hostel policies, maintain cleanliness, and contribute to a safe, peaceful, and welcoming community for everyone.',
      Icon: Compass,
      color: 'text-theme-mustard',
      stamp: 'WELCOMING',
      stampStyle: 'border-theme-mustard text-theme-mustard bg-theme-mustard/5'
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
        <div className="text-left space-y-4 max-w-3xl mb-12 border-b-2 border-theme-ink pb-6">
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2">
            <span className="hanko-stamp text-[10px] py-0.5 px-2">SAFETY REGISTER</span>
            <span className="font-serif text-xs font-bold text-theme-mustard uppercase tracking-widest">
              — Resident Protection Protocols
            </span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants} 
            className="text-4xl sm:text-5xl font-serif font-black text-theme-text-light leading-none"
          >
            Safety <span className="text-theme-terracotta underline decoration-wavy decoration-2 underline-offset-4">Protocols Ledger</span>
          </motion.h1>
          
          <motion.p 
            variants={itemVariants} 
            className="text-sm sm:text-base text-theme-mustard font-medium leading-relaxed pt-2"
          >
            At HOMELIKE, the safety and well-being of every resident are our highest priorities. We maintain strict safety standards and proactive measures to ensure a secure, comfortable, and worry-free living environment.
          </motion.p>
        </div>

        {/* Outer booklet paper page */}
        <motion.section 
          variants={itemVariants} 
          className="paper-sheet rounded-lg p-6 sm:p-8 md:p-10 mb-8 text-left relative overflow-hidden shadow-xl"
        >
          {/* Halftone texture background */}
          <div className="absolute inset-0 halftone-bg pointer-events-none" />

          {/* Double ink border outline inside the paper sheet */}
          <div className="border-double border-4 border-theme-ink/75 p-6 rounded-md relative z-10 space-y-8 bg-theme-paper-light/20">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-theme-ink/30 pb-4 gap-4">
              <div className="space-y-1">
                <h2 className="text-xl font-serif font-black text-theme-ink flex items-center">
                  <ShieldCheck className="w-5 h-5 text-theme-sage mr-2 animate-pulse" />
                  PROTECTION STANDARDS REGISTRY
                </h2>
                <p className="text-[10px] font-mono text-theme-ink-light">AUTHENTICATED STATUS LEDGER: ACTIVE</p>
              </div>
              <span className="hanko-stamp text-[10px] py-1 px-3 rotate-3 bg-theme-terracotta/95 text-theme-paper font-serif font-bold">
                安全第一
              </span>
            </div>

            {/* Grid of Protocols */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {protocols.map((proto, idx) => {
                const ProtoIcon = proto.Icon;
                return (
                  <div 
                    key={idx} 
                    className="p-5 bg-theme-paper-light border border-theme-ink rounded-lg shadow-[2px_2px_0px_var(--color-theme-ink)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all duration-200 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div className={`p-2.5 rounded-md bg-theme-paper border border-theme-ink/40 ${proto.color}`}>
                          <ProtoIcon className="w-5 h-5" />
                        </div>
                        <span className={`hanko-stamp text-[9px] font-serif font-bold py-0.5 px-2 rotate-2 ${proto.stampStyle}`}>
                          {proto.stamp}
                        </span>
                      </div>
                      <h3 className="font-serif text-sm font-bold text-theme-ink">
                        {proto.title}
                      </h3>
                      <p className="font-sans text-xs text-theme-ink-light leading-relaxed">
                        {proto.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom contact block */}
            <div className="border-t border-theme-ink/30 pt-6 mt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs font-serif text-theme-ink font-bold">
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-sans text-theme-ink-light tracking-wider">Report Security Concerns</p>
                <p className="text-theme-ink">Email: <span className="text-theme-terracotta font-mono font-bold">support@homelike.com</span></p>
              </div>
              <div className="space-y-1 md:text-right">
                <p className="text-[10px] uppercase font-sans text-theme-ink-light tracking-wider">Emergency Helpline</p>
                <p className="text-theme-ink">Phone: <span className="text-theme-terracotta font-mono font-bold">+91 93418554493</span></p>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}
