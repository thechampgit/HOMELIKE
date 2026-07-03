import React, { useEffect, useState } from 'react';

const PETAL_COUNT = 16;

export default function BackgroundArtwork() {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    // Generate petals only on client-side mount with random properties
    const generated = Array.from({ length: PETAL_COUNT }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 15}s`,
      duration: `${10 + Math.random() * 12}s`,
      scale: 0.35 + Math.random() * 0.65,
      opacity: 0.3 + Math.random() * 0.5,
      rotateStart: `${Math.random() * 360}deg`
    }));
    setPetals(generated);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 select-none">
      {/* Hidden shared SVG definitions block */}
      <svg className="absolute w-0 h-0" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Main Sakura Flower */}
          <g id="sakura-flower">
            {/* 5 petals */}
            <path d="M0 0 C -8 -13, -13 -8, 0 -18 C 13 -8, 8 -13, 0 0" fill="#fca5b7" stroke="#e25c75" strokeWidth="0.8" />
            <path d="M0 0 C 13 -8, 8 13, 18 0 C 8 -13, 13 -8, 0 0" fill="#fca5b7" stroke="#e25c75" strokeWidth="0.8" transform="rotate(72)" />
            <path d="M0 0 C 8 13, -13 8, 0 18 C -13 8, 8 13, 0 0" fill="#fca5b7" stroke="#e25c75" strokeWidth="0.8" transform="rotate(144)" />
            <path d="M0 0 C -13 8, -8 -13, -18 0 C -8 13, -13 8, 0 0" fill="#fca5b7" stroke="#e25c75" strokeWidth="0.8" transform="rotate(216)" />
            <path d="M0 0 C -8 -13, 13 -8, 0 -18 C 13 -8, -8 -13, 0 0" fill="#fca5b7" stroke="#e25c75" strokeWidth="0.8" transform="rotate(288)" />
            {/* Pistils / Stamen details */}
            <circle cx="0" cy="0" r="2.5" fill="#e25c75" />
            <circle cx="0" cy="0" r="1.2" fill="#fff" />
            <circle cx="0" cy="0" r="0.5" fill="#d4a76a" />
          </g>

          {/* Sakura Flower Variant 2 (Creamy Washi color with Terracotta outlines) */}
          <g id="sakura-flower-cream">
            <path d="M0 0 C -8 -13, -13 -8, 0 -18 C 13 -8, 8 -13, 0 0" fill="#fcf7ee" stroke="#cc5b36" strokeWidth="0.8" />
            <path d="M0 0 C 13 -8, 8 13, 18 0 C 8 -13, 13 -8, 0 0" fill="#fcf7ee" stroke="#cc5b36" strokeWidth="0.8" transform="rotate(72)" />
            <path d="M0 0 C 8 13, -13 8, 0 18 C -13 8, 8 13, 0 0" fill="#fcf7ee" stroke="#cc5b36" strokeWidth="0.8" transform="rotate(144)" />
            <path d="M0 0 C -13 8, -8 -13, -18 0 C -8 13, -13 8, 0 0" fill="#fcf7ee" stroke="#cc5b36" strokeWidth="0.8" transform="rotate(216)" />
            <path d="M0 0 C -8 -13, 13 -8, 0 -18 C 13 -8, -8 -13, 0 0" fill="#fcf7ee" stroke="#cc5b36" strokeWidth="0.8" transform="rotate(288)" />
            <circle cx="0" cy="0" r="2.5" fill="#cc5b36" />
            <circle cx="0" cy="0" r="0.8" fill="#d4a76a" />
          </g>

          {/* Buds */}
          <g id="sakura-bud">
            <path d="M0 0 C -3 -6, -6 -3, -1 -8 C 3 -3, 1 -6, 0 0" fill="#cc5b36" stroke="#2b2824" strokeWidth="0.6" />
            <path d="M0 0 C 3 -3, 1 6, 8 1 C 1 -6, 3 -3, 0 0" fill="#e25c75" stroke="#2b2824" strokeWidth="0.6" transform="rotate(45)" />
            <circle cx="0" cy="0" r="1" fill="#2b2824" />
          </g>

          {/* Falling Petal */}
          <g id="sakura-petal">
            <path d="M0 0 C -4 -6, -8 -4, -3 -10 C 2 -5, 0 -8, 0 0" fill="#fca5b7" stroke="#e25c75" strokeWidth="0.4" />
          </g>
        </defs>
      </svg>

      {/* Floating Sakura Petals Overlay */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {petals.map((petal) => (
          <div
            key={petal.id}
            className="absolute animate-sakura pointer-events-none"
            style={{
              left: petal.left,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
              opacity: petal.opacity,
              top: '-30px',
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              style={{
                transform: `scale(${petal.scale}) rotate(${petal.rotateStart})`,
              }}
            >
              <use href="#sakura-petal" />
            </svg>
          </div>
        ))}
      </div>

      {/* Bottom-Right Waves & Sakura Branch Cluster */}
      <div className="absolute bottom-0 right-0 w-[45vw] h-[55vh] max-w-[650px] max-h-[750px] pointer-events-none z-0 translate-x-[5%] translate-y-[5%] animate-wave-slow">
        <svg
          className="w-full h-full opacity-80 dark:opacity-55"
          viewBox="0 0 500 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Deep Navy background wave */}
          <path
            d="M 200 500 C 250 430, 310 390, 350 360 C 400 320, 460 300, 500 290 L 500 500 Z"
            fill="#1c2027"
            className="fill-theme-bg dark:fill-[#0c0f13]"
            opacity="0.8"
          />

          {/* Sage Green Wave */}
          <path
            d="M 120 500 C 180 430, 260 370, 310 320 C 370 260, 430 200, 500 180 L 500 330 C 440 350, 380 390, 320 450 Z"
            fill="#758c6e"
            opacity="0.9"
          />
          {/* Sage Green Wave Gold Highlight Accent */}
          <path
            d="M 120 500 C 180 430, 260 370, 310 320 C 370 260, 430 200, 500 180"
            stroke="#d4a76a"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity="0.75"
          />

          {/* Terracotta Red Wave */}
          <path
            d="M 60 500 C 130 450, 210 410, 250 340 C 290 270, 370 170, 500 110 L 500 210 C 400 260, 330 350, 230 440 L 150 500 Z"
            fill="#cc5b36"
            opacity="0.95"
          />
          {/* Terracotta Red Wave Gold Edge */}
          <path
            d="M 60 500 C 130 450, 210 410, 250 340 C 290 270, 370 170, 500 110"
            stroke="#d4a76a"
            strokeWidth="2.5"
          />

          {/* Deep Navy overlay wave */}
          <path
            d="M 0 500 C 80 470, 150 440, 190 370 C 230 300, 300 210, 450 70 L 500 80 L 500 130 C 360 250, 280 340, 150 460 L 80 500 Z"
            fill="#2b323e"
            className="fill-theme-bg/60 dark:fill-[#13161c]"
            opacity="0.9"
          />
          <path
            d="M 0 500 C 80 470, 150 440, 190 370 C 230 300, 300 210, 450 70"
            stroke="#2b2824"
            className="stroke-theme-ink/30"
            strokeWidth="1.5"
          />

          {/* Branches (Japanese Woodblock Vibe) */}
          <g className="animate-branch-sway">
            {/* Branch 1 */}
            <path
              d="M 280 370 C 250 320, 200 290, 160 300 C 130 310, 110 340, 90 320 C 70 300, 80 260, 60 240"
              stroke="#2b2824"
              className="stroke-theme-ink dark:stroke-[#ede3cd]"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Side twigs */}
            <path
              d="M 200 295 C 180 265, 190 235, 170 215"
              stroke="#2b2824"
              className="stroke-theme-ink dark:stroke-[#ede3cd]"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 130 308 C 120 280, 130 260, 120 240"
              stroke="#2b2824"
              className="stroke-theme-ink dark:stroke-[#ede3cd]"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 90 320 C 85 350, 65 360, 50 370"
              stroke="#2b2824"
              className="stroke-theme-ink dark:stroke-[#ede3cd]"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Flowers on Branch 1 */}
            <use href="#sakura-flower" x="60" y="240" />
            <use href="#sakura-flower-cream" x="90" y="320" />
            <use href="#sakura-flower" x="120" y="240" transform="scale(1.15) translate(-10, -20)" />
            <use href="#sakura-flower-cream" x="170" y="215" />
            <use href="#sakura-bud" x="160" y="300" />
            <use href="#sakura-bud" x="50" y="370" />
          </g>

          <g className="animate-branch-sway" style={{ animationDelay: '1.5s' }}>
            {/* Branch 2 */}
            <path
              d="M 380 220 C 360 170, 320 130, 280 110 C 240 90, 210 120, 180 100 C 150 80, 160 50, 130 30"
              stroke="#2b2824"
              className="stroke-theme-ink dark:stroke-[#ede3cd]"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 280 110 C 270 80, 290 60, 280 40"
              stroke="#2b2824"
              className="stroke-theme-ink dark:stroke-[#ede3cd]"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M 210 115 C 200 80, 180 70, 170 50"
              stroke="#2b2824"
              className="stroke-theme-ink dark:stroke-[#ede3cd]"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Flowers on Branch 2 */}
            <use href="#sakura-flower-cream" x="130" y="30" />
            <use href="#sakura-flower" x="170" y="50" transform="scale(0.9) translate(20, 10)" />
            <use href="#sakura-flower-cream" x="280" y="40" />
            <use href="#sakura-flower" x="280" y="110" />
            <use href="#sakura-flower" x="210" y="115" transform="scale(1.1) translate(-20, -10)" />
            <use href="#sakura-bud" x="180" y="100" />
            <use href="#sakura-bud" x="320" y="130" />
            <use href="#sakura-flower-cream" x="360" y="170" />
          </g>
        </svg>
      </div>

      {/* Top-Left Branch spray */}
      <div className="absolute top-0 left-0 w-[25vw] h-[30vh] max-w-[350px] max-h-[400px] pointer-events-none z-0 -translate-x-[5%] -translate-y-[5%] animate-branch-sway-left">
        <svg
          className="w-full h-full opacity-70 dark:opacity-45"
          viewBox="0 0 300 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Top left wave flow overlay */}
          <path
            d="M 0 0 C 100 20, 150 70, 180 110 L 0 110 Z"
            fill="#cc5b36"
            opacity="0.15"
          />
          <path
            d="M 0 0 C 80 35, 110 80, 130 120 L 0 120 Z"
            fill="#758c6e"
            opacity="0.1"
          />

          {/* Branch */}
          <path
            d="M 0 0 C 50 40, 100 60, 140 50 C 170 42, 190 60, 210 50 C 230 40, 240 20, 260 10"
            stroke="#2b2824"
            className="stroke-theme-ink dark:stroke-[#ede3cd]"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M 100 60 C 110 80, 130 90, 140 110"
            stroke="#2b2824"
            className="stroke-theme-ink dark:stroke-[#ede3cd]"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M 140 50 C 150 25, 170 15, 180 5"
            stroke="#2b2824"
            className="stroke-theme-ink dark:stroke-[#ede3cd]"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Flowers */}
          <use href="#sakura-flower" x="260" y="10" />
          <use href="#sakura-flower-cream" x="210" y="50" transform="scale(0.95) translate(10, 5)" />
          <use href="#sakura-bud" x="180" y="5" />
          <use href="#sakura-flower" x="140" y="50" transform="scale(1.15) translate(-15, -10)" />
          <use href="#sakura-flower-cream" x="140" y="110" />
          <use href="#sakura-bud" x="100" y="60" />
        </svg>
      </div>

      {/* Fixed Vertical Branding Column (Right on the left edge, visible on desktop viewports) */}
      <div className="fixed left-7 top-1/2 -translate-y-1/2 z-10 flex flex-col items-center select-none pointer-events-none hidden xl:flex text-theme-terracotta opacity-40 dark:opacity-25 transition-opacity duration-300">
        {/* English Brand Stack */}
        <div className="text-[10px] tracking-[0.35em] font-serif uppercase vertical-writing font-black mb-3">
          HOMELIKE
        </div>
        
        {/* Japanese Brand Stack */}
        <div className="text-[11px] tracking-[0.25em] font-serif font-black vertical-writing mb-4">
          ホームライク
        </div>

        {/* Decorative connecting vertical line */}
        <div className="w-[1px] h-24 bg-theme-terracotta/40 dark:bg-theme-terracotta/20 mb-4" />

        {/* Hanko Stamp Signature (Kyoto stamp) */}
        <div className="hanko-stamp text-[8px] py-1 px-1.5 rotate-6 bg-theme-terracotta/80 dark:bg-theme-terracotta/40 border-theme-terracotta text-theme-paper font-black">
          京都
        </div>
      </div>
    </div>
  );
}
