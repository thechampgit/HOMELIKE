import React from 'react';
import { motion } from 'framer-motion';
import { 
  Moon, VolumeX, Coffee, Heart, Users, 
  PhoneCall, Smile, Volume1 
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

export default function QuietHours() {
  const guidelines = [
    {
      title: 'Quiet Hours schedule',
      desc: 'Quiet hours are observed daily from 10:00 PM to 7:00 AM. Please keep conversations, music, and other activities at a low volume.',
      Icon: Moon,
      color: 'text-theme-terracotta',
      stamp: '10PM - 7AM',
      stampStyle: 'border-theme-terracotta text-theme-terracotta bg-theme-terracotta/5'
    },
    {
      title: 'Noise Control Guidelines',
      desc: 'Avoid loud conversations, phone calls, televisions, speakers, and other noise that may disturb fellow residents, especially in shared areas and hallways.',
      Icon: VolumeX,
      color: 'text-theme-sage',
      stamp: 'LOW VOL',
      stampStyle: 'border-theme-sage text-theme-sage bg-theme-sage/5'
    },
    {
      title: 'Shared Spaces Atmosphere',
      desc: 'If using common lounges or study areas during quiet hours, maintain a calm atmosphere and use headphones when listening to audio or watching videos.',
      Icon: Coffee,
      color: 'text-theme-violet',
      stamp: 'HEADPHONES',
      stampStyle: 'border-theme-violet text-theme-violet bg-theme-violet/5'
    },
    {
      title: 'Respect Your Neighbors',
      desc: 'Be mindful when opening or closing doors, moving furniture, or returning to your room late at night.',
      Icon: Heart,
      color: 'text-theme-mustard',
      stamp: 'MINDFUL',
      stampStyle: 'border-theme-mustard text-theme-mustard bg-theme-mustard/5'
    },
    {
      title: 'Social Gatherings policy',
      desc: 'Social gatherings should conclude before quiet hours begin unless otherwise permitted by hostel management.',
      Icon: Users,
      color: 'text-theme-terracotta',
      stamp: 'CONCLUDED',
      stampStyle: 'border-theme-terracotta text-theme-terracotta bg-theme-terracotta/5'
    },
    {
      title: 'Reporting Disturbances',
      desc: 'Residents experiencing excessive noise are encouraged to contact the reception or management team so the issue can be addressed promptly.',
      Icon: PhoneCall,
      color: 'text-theme-sage',
      stamp: '24/7 SUPPORT',
      stampStyle: 'border-theme-sage text-theme-sage bg-theme-sage/5'
    },
    {
      title: 'Creating a Peaceful Community',
      desc: 'By respecting quiet hours, we help ensure every resident can rest, study, and enjoy a comfortable living environment. Thank you for contributing to a respectful and harmonious community.',
      Icon: Smile,
      color: 'text-theme-violet',
      stamp: 'HARMONIOUS',
      stampStyle: 'border-theme-violet text-theme-violet bg-theme-violet/5'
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
            <span className="hanko-stamp text-[10px] py-0.5 px-2">QUIET REGISTER</span>
            <span className="font-serif text-xs font-bold text-theme-mustard uppercase tracking-widest">
              — Resident Serenity Guidelines
            </span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants} 
            className="text-4xl sm:text-5xl font-serif font-black text-theme-text-light leading-none"
          >
            Quiet Hours <span className="text-theme-terracotta underline decoration-wavy decoration-2 underline-offset-4">Policy Ledger</span>
          </motion.h1>
          
          <motion.p 
            variants={itemVariants} 
            className="text-sm sm:text-base text-theme-mustard font-medium leading-relaxed pt-2"
          >
            To ensure a peaceful and comfortable environment for all residents, HOMELIKE observes designated quiet hours. We kindly ask everyone to be respectful and considerate during these times.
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
                  <Volume1 className="w-5 h-5 text-theme-sage mr-2 animate-pulse" />
                  RESONANCE CONTROLS REGISTRY
                </h2>
                <p className="text-[10px] font-mono text-theme-ink-light">AUTHENTICATED STATUS LEDGER: ACTIVE</p>
              </div>
              <span className="hanko-stamp text-[10px] py-1 px-3 rotate-3 bg-theme-terracotta/95 text-theme-paper font-serif font-bold">
                静寂規律
              </span>
            </div>

            {/* Grid of Guidelines */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {guidelines.map((guide, idx) => {
                const GuideIcon = guide.Icon;
                return (
                  <div 
                    key={idx} 
                    className="p-5 bg-theme-paper-light border border-theme-ink rounded-lg shadow-[2px_2px_0px_var(--color-theme-ink)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all duration-200 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div className={`p-2.5 rounded-md bg-theme-paper border border-theme-ink/40 ${guide.color}`}>
                          <GuideIcon className="w-5 h-5" />
                        </div>
                        <span className={`hanko-stamp text-[9px] font-serif font-bold py-0.5 px-2 rotate-2 ${guide.stampStyle}`}>
                          {guide.stamp}
                        </span>
                      </div>
                      <h3 className="font-serif text-sm font-bold text-theme-ink">
                        {guide.title}
                      </h3>
                      <p className="font-sans text-xs text-theme-ink-light leading-relaxed">
                        {guide.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom contact block */}
            <div className="border-t border-theme-ink/30 pt-6 mt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs font-serif text-theme-ink font-bold">
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-sans text-theme-ink-light tracking-wider">Report Noise Disturbances</p>
                <p className="text-theme-ink">Email: <span className="text-theme-terracotta font-mono font-bold">support@homelike.com</span></p>
              </div>
              <div className="space-y-1 md:text-right">
                <p className="text-[10px] uppercase font-sans text-theme-ink-light tracking-wider">Reception helpline desk</p>
                <p className="text-theme-ink">Phone: <span className="text-theme-terracotta font-mono font-bold">+91 93418554493</span></p>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}
