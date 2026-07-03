import React from 'react';
import { Compass } from 'lucide-react';

export default function EmptyState({ 
  title = 'Registry Empty', 
  description = 'No matching logs are currently logged in this database wing.', 
  Icon = Compass 
}) {
  return (
    <div className="border border-dashed border-theme-ink/50 dark:border-[#ede3cd]/30 p-12 text-center rounded bg-theme-paper-light dark:bg-[#1b1e25] relative overflow-hidden shadow-[2px_2px_0px_var(--color-theme-ink)] dark:shadow-[2px_2px_0px_rgba(237,227,205,0.15)]">
      <div className="absolute inset-0 halftone-bg pointer-events-none opacity-5 dark:opacity-15" />
      
      <div className="relative z-10 space-y-4">
        {/* Mock Hanko stamp container for the icon */}
        <div className="w-14 h-14 rounded-full border-2 border-dashed border-theme-terracotta flex items-center justify-center mx-auto text-theme-terracotta bg-theme-terracotta/5 -rotate-6 animate-pulse">
          <Icon className="w-6 h-6" />
        </div>
        
        <div className="space-y-1">
          <h4 className="font-serif font-black text-sm text-theme-ink dark:text-[#ede3cd] uppercase tracking-wider">
            {title}
          </h4>
          <p className="text-xs text-theme-ink-light dark:text-[#ede3cd]/70 font-sans font-medium max-w-sm mx-auto leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
