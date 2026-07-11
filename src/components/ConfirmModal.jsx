import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, LogOut } from 'lucide-react';

export default function ConfirmModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = "ARE YOU SURE?", 
  message = "Do you want to disconnect from your session? Any unsaved changes may be lost." 
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop with a subtle blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
          />

          {/* Modal Card using the Japanese Scrapbook paper aesthetics */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="bg-theme-paper border-ink-double rounded-lg w-full max-w-sm p-6 relative z-10 text-center shadow-2xl overflow-hidden"
          >
            {/* Halftone Dot BG Pattern */}
            <div className="absolute inset-0 halftone-bg pointer-events-none opacity-10" />

            {/* Hanko-like Red Seal watermark decoration on background */}
            <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full border-4 border-theme-terracotta/10 flex items-center justify-center -rotate-12 pointer-events-none select-none">
              <span className="text-theme-terracotta/10 font-serif font-black text-3xl">宿</span>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-theme-ink-light hover:text-theme-terracotta border border-theme-ink/20 hover:border-theme-terracotta p-1.5 rounded transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {/* Icon */}
            <div className="mx-auto w-12 h-12 rounded-full bg-theme-terracotta/10 flex items-center justify-center mb-4 border border-theme-terracotta/30">
              <LogOut className="w-5 h-5 text-theme-terracotta" />
            </div>

            {/* Title - ARE YOU SURE? */}
            <h3 className="font-serif text-lg font-black tracking-widest text-theme-ink uppercase mb-2">
              {title}
            </h3>

            {/* Message */}
            <p className="text-xs text-theme-ink-light font-sans leading-relaxed mb-6 px-2">
              {message}
            </p>

            {/* Actions */}
            <div className="flex gap-3 font-serif text-xs font-black">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 border border-theme-ink text-theme-ink uppercase tracking-wider rounded hover:bg-theme-ink/5 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="flex-1 py-2.5 bg-theme-terracotta text-theme-paper uppercase tracking-wider rounded border border-theme-ink shadow-[3px_3px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_var(--color-theme-ink)] transition-all cursor-pointer"
              >
                Logout
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
