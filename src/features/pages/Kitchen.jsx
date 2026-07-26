import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, Tag, Volume2, ShieldAlert, Droplet, 
  Trash2, Cpu, Smile, ChefHat 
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

export default function Kitchen() {
  const guidelines = [
    {
      title: 'Clean As You Go',
      desc: 'Wash and return all utensils, cookware, and dishes immediately after use. Wipe down countertops and cooking surfaces before leaving.',
      Icon: Sparkles,
      color: 'text-theme-terracotta',
      stamp: 'SPOTLESS',
      stampStyle: 'border-theme-terracotta text-theme-terracotta bg-theme-terracotta/5'
    },
    {
      title: 'Label & Store Food',
      desc: 'Store your food in the designated areas and clearly label it with your name and date. Dispose of expired items promptly.',
      Icon: Tag,
      color: 'text-theme-sage',
      stamp: 'ORGANIZED',
      stampStyle: 'border-theme-sage text-theme-sage bg-theme-sage/5'
    },
    {
      title: 'Respect Shared Space',
      desc: 'Be mindful of others by limiting kitchen use during busy hours and keeping noise to a minimum.',
      Icon: Volume2,
      color: 'text-theme-violet',
      stamp: 'CONSIDERATE',
      stampStyle: 'border-theme-violet text-theme-violet bg-theme-violet/5'
    },
    {
      title: 'Practice Food Safety',
      desc: 'Store perishable items in the refrigerator, keep raw and cooked foods separate, and avoid leaving food unattended while cooking.',
      Icon: ShieldAlert,
      color: 'text-theme-mustard',
      stamp: 'SECURED',
      stampStyle: 'border-theme-mustard text-theme-mustard bg-theme-mustard/5'
    },
    {
      title: 'Conserve Resources',
      desc: 'Turn off appliances, lights, and water taps after use to save energy and prevent unnecessary waste.',
      Icon: Droplet,
      color: 'text-theme-terracotta',
      stamp: 'EFFICIENT',
      stampStyle: 'border-theme-terracotta text-theme-terracotta bg-theme-terracotta/5'
    },
    {
      title: 'Dispose of Waste Properly',
      desc: 'Separate recyclable and non-recyclable waste and use the designated bins to maintain a clean kitchen.',
      Icon: Trash2,
      color: 'text-theme-sage',
      stamp: 'RECYCLABLE',
      stampStyle: 'border-theme-sage text-theme-sage bg-theme-sage/5'
    },
    {
      title: 'Use Appliances Responsibly',
      desc: 'Operate kitchen appliances according to the provided instructions and report any damage or malfunction to the management immediately.',
      Icon: Cpu,
      color: 'text-theme-violet',
      stamp: 'COMPLIANT',
      stampStyle: 'border-theme-violet text-theme-violet bg-theme-violet/5'
    },
    {
      title: 'Keep It Friendly',
      desc: 'Respect fellow residents, share kitchen space courteously, and help maintain a clean, organized, and enjoyable cooking environment for everyone.',
      Icon: Smile,
      color: 'text-theme-mustard',
      stamp: 'HARMONIOUS',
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
            <span className="hanko-stamp text-[10px] py-0.5 px-2">KITCHEN REGISTER</span>
            <span className="font-serif text-xs font-bold text-theme-mustard uppercase tracking-widest">
              — Shared Culinary Guidelines
            </span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants} 
            className="text-4xl sm:text-5xl font-serif font-black text-theme-text-light leading-none"
          >
            Shared <span className="text-theme-terracotta underline decoration-wavy decoration-2 underline-offset-4">Kitchen Guide</span>
          </motion.h1>
          
          <motion.p 
            variants={itemVariants} 
            className="text-sm sm:text-base text-theme-mustard font-medium leading-relaxed pt-2"
          >
            Our shared kitchen is designed to provide a convenient and enjoyable cooking experience for all residents. Please follow these guidelines to help keep the space clean, safe, and welcoming.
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
                  <ChefHat className="w-5 h-5 text-theme-sage mr-2 animate-pulse" />
                  CULINARY PROTOCOL LEDGER
                </h2>
                <p className="text-[10px] font-mono text-theme-ink-light">AUTHENTICATED STATUS LEDGER: ACTIVE</p>
              </div>
              <span className="hanko-stamp text-[10px] py-1 px-3 rotate-3 bg-theme-terracotta/95 text-theme-paper font-serif font-bold">
                台所規律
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
                <p className="text-[10px] uppercase font-sans text-theme-ink-light tracking-wider">Report Kitchen Maintenance</p>
                <p className="text-theme-ink">Email: <span className="text-theme-terracotta font-mono font-bold">support@homelike.com</span></p>
              </div>
              <div className="space-y-1 md:text-right">
                <p className="text-[10px] uppercase font-sans text-theme-ink-light tracking-wider">Helpline Desk</p>
                <p className="text-theme-ink">Phone: <span className="text-theme-terracotta font-mono font-bold">+91 93418554493</span></p>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}
