import React from 'react';

export default function Skeleton({ className = '' }) {
  return (
    <div 
      className={`animate-pulse bg-theme-ink/10 dark:bg-[#ede3cd]/15 rounded ${className}`} 
      aria-hidden="true"
    />
  );
}
