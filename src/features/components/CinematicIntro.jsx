import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';

const vertexShader = `
  uniform float uTime;
  uniform float uProgress;
  uniform float uMorph;
  uniform float uCollapse;

  attribute vec3 aTarget;
  attribute vec3 aRandom;
  attribute float aSize;
  attribute float aIsStar;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vIsStar;
  varying float vMorph;

  // Simplex 3D Noise Shader implementation
  vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

  float snoise(vec3 v){ 
    const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
    const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy) );
    vec3 x0 =   v - i + dot(i, C.xxx) ;

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min( g.xyz, l.zxy );
    vec3 i2 = max( g.xyz, l.zxy );

    vec3 x1 = x0 - i1 + 1.0 * C.xxx;
    vec3 x2 = x0 - i2 + 2.0 * C.xxx;
    vec3 x3 = x0 - D.yyy;

    i = mod(i, 289.0 ); 
    vec4 p = permute( permute( permute( 
               i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
             + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
             + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

    float n_ = 1.0/7.0; 
    vec3  ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z *ns.z);

    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_ );

    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4( x.xy, y.xy );
    vec4 b1 = vec4( x.zw, y.zw );

    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

    vec3 p0 = vec3(a0.xy,h.x);
    vec3 p1 = vec3(a0.zw,h.y);
    vec3 p2 = vec3(a1.xy,h.z);
    vec3 p3 = vec3(a1.zw,h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                  dot(p2,x2), dot(p3,x3) ) );
  }

  void main() {
    vColor = color;
    vIsStar = aIsStar;
    vMorph = uMorph;

    // Disintegration opacity transitions
    if (aIsStar > 0.5) {
      // Stars fade out slightly during collapse
      vAlpha = 0.5 * (1.0 - uCollapse * 0.7);
    } else {
      // UI text particles dissolve as they merge/crystallize into solid logo
      vAlpha = 1.0 - uCollapse * 0.92;
    }

    vec3 pos = position;

    // Simplex noise-based drift
    vec3 noiseVec = vec3(
      snoise(pos * 0.003 + vec3(uTime * 0.06, 0.0, 0.0)),
      snoise(pos * 0.003 + vec3(0.0, uTime * 0.06, 0.0)),
      snoise(pos * 0.003 + vec3(0.0, 0.0, uTime * 0.06))
    );

    // Galaxy swirl force
    float swirlAngle = uTime * 0.25 + aRandom.x * 6.28;
    vec3 swirlVec = vec3(
      cos(swirlAngle) * 60.0,
      sin(swirlAngle) * 60.0,
      aRandom.z * 180.0
    );

    // Starfield drifts slower for stunning parallax depth
    float driftStrength = (aIsStar > 0.5) ? 0.35 : 1.0;
    
    // Reduce noise drift and swirl to 0 as uCollapse goes to 1, causing particles to freeze on target
    float noiseFactor = 1.0 - uCollapse;
    vec3 dispersed = pos + (noiseVec * 200.0 + swirlVec) * uProgress * driftStrength * noiseFactor + aRandom * 50.0 * uProgress * noiseFactor;

    // Morph target - UI particles morph to the word "HOMELIKE", stars stay in space
    vec3 morphed = mix(dispersed, mix(dispersed, aTarget, uMorph), 1.0 - aIsStar);

    // Orbit drift around the assembled word
    if (aIsStar < 0.5) {
      float orbitAngle = uTime * 2.0 + aRandom.y * 6.28;
      float orbitRadius = 2.0 + aRandom.z * 4.0;
      morphed.x += cos(orbitAngle) * orbitRadius * (1.0 - uCollapse) * uMorph;
      morphed.y += sin(orbitAngle) * orbitRadius * (1.0 - uCollapse) * uMorph;
    }

    // Freeze particles exactly on targets (aTarget) when uCollapse is 1
    vec3 finalPos = morphed;

    vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Size attenuation
    float sizeMultiplier = (aIsStar > 0.5) ? 0.6 : 1.0;
    gl_PointSize = aSize * sizeMultiplier * (350.0 / -mvPosition.z) * (1.0 - uCollapse * 0.5 * (1.0 - aIsStar));
  }
`;

const fragmentShader = `
  uniform float uMorph;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vIsStar;

  void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);
    if (dist > 0.5) discard;

    // Smooth feathered circle for soft bloom glow
    float alpha = smoothstep(0.5, 0.08, dist) * vAlpha;

    // Color tuning: Stars glow soft blue/white, morphing text glows electric blue-white
    vec3 finalColor = vColor;
    if (vIsStar > 0.5) {
      finalColor = mix(vColor, vec3(0.7, 0.88, 1.0), 0.4);
    } else {
      // Shift text particles towards soft glowing white-blue as they morph
      vec3 targetColor = vec3(0.9, 0.94, 1.0); 
      finalColor = mix(vColor, targetColor, uMorph * 0.95);
    }

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export default function CinematicIntro({ onComplete }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [logoOpacity, setLogoOpacity] = useState(0);

  useEffect(() => {
    let width = window.innerWidth;
    let height = window.innerHeight;

    // 1. Draw Mock Homepage UI to offscreen canvas
    const offscreen = document.createElement('canvas');
    const scale = 0.5; 
    offscreen.width = width * scale;
    offscreen.height = height * scale;
    const ctx = offscreen.getContext('2d');

    // Fill background (traditional dark red)
    ctx.fillStyle = '#580f1e';
    ctx.fillRect(0, 0, offscreen.width, offscreen.height);

    // Draw Mock Nav bar
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.round(14 * scale)}px 'Lora', serif`;
    ctx.fillText('HOMELIKE', 35 * scale, 35 * scale);

    ctx.fillStyle = '#e5b567'; 
    ctx.font = `${Math.round(9 * scale)}px sans-serif`;
    ctx.fillText('ABOUT', (offscreen.width - 240) * scale, 33 * scale);
    ctx.fillText('SERVICES', (offscreen.width - 190) * scale, 33 * scale);
    ctx.fillText('ROOMS', (offscreen.width - 120) * scale, 33 * scale);
    ctx.fillText('CONTACT', (offscreen.width - 70) * scale, 33 * scale);

    // Draw Mock Hero Section
    ctx.fillStyle = '#ffffff';
    ctx.font = `black ${Math.round(32 * scale)}px 'Lora', serif`;
    ctx.fillText('Smart Residency', 35 * scale, (offscreen.height * 0.35) * scale);
    ctx.fillText('Services', 35 * scale, (offscreen.height * 0.45) * scale);

    ctx.fillStyle = '#e5b567';
    ctx.font = `${Math.round(11 * scale)}px sans-serif`;
    ctx.fillText('CHAPTER 02 — UTILITIES REGISTER', 35 * scale, (offscreen.height * 0.28) * scale);

    // Draw decorative cards mock outlines
    ctx.strokeStyle = '#c23c21'; 
    ctx.lineWidth = 1;
    ctx.strokeRect(35 * scale, (offscreen.height * 0.55) * scale, 120 * scale, 80 * scale);
    ctx.strokeRect(175 * scale, (offscreen.height * 0.55) * scale, 120 * scale, 80 * scale);
    ctx.strokeRect(315 * scale, (offscreen.height * 0.55) * scale, 120 * scale, 80 * scale);

    // Extract UI pixel details
    const imgData = ctx.getImageData(0, 0, offscreen.width, offscreen.height);
    const pixels = imgData.data;
    const initialPositions = [];
    const colors = [];
    const aIsStar = [];

    const stepX = 2; 
    const stepY = 2;
    for (let y = 0; y < offscreen.height; y += stepY) {
      for (let x = 0; x < offscreen.width; x += stepX) {
        const i = (y * offscreen.width + x) * 4;
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const a = pixels[i + 3];

        const isBg = Math.abs(r - 88) < 5 && Math.abs(g - 15) < 5 && Math.abs(b - 30) < 5;
        if (a > 0 && !isBg) {
          const px = (x / scale) - width / 2;
          const py = -(y / scale) + height / 2;
          initialPositions.push(px, py, 0);
          
          // Disintegration particles: White with subtle blue highlights
          if (Math.random() > 0.3) {
            colors.push(1.0, 1.0, 1.0); // pure white
          } else {
            colors.push(0.85, 0.93, 1.0); // soft blue-white
          }

          aIsStar.push(0.0); // 0.0 represents UI particle
        }
      }
    }

    const uiParticleCount = initialPositions.length / 3;

    // 2. Generate Background Starfield particles for depth parallax
    const starCount = 9000;
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const dist = 300 + Math.random() * 1000;

      const sx = dist * Math.sin(phi) * Math.cos(theta);
      const sy = dist * Math.sin(phi) * Math.sin(theta);
      const sz = dist * Math.cos(phi) - 400;

      initialPositions.push(sx, sy, sz);

      if (Math.random() > 0.4) {
        colors.push(1.0, 1.0, 1.0);
      } else {
        colors.push(0.7, 0.88, 1.0);
      }

      aIsStar.push(1.0); // 1.0 represents star particle
    }

    const totalParticleCount = initialPositions.length / 3;

    // 3. Draw target logo text ("HOMELIKE") on offscreen canvas - ENLARGED font size
    const targetCanvas = document.createElement('canvas');
    targetCanvas.width = width * scale;
    targetCanvas.height = height * scale;
    const targetCtx = targetCanvas.getContext('2d');
    targetCtx.fillStyle = '#000000';
    targetCtx.fillRect(0, 0, targetCanvas.width, targetCanvas.height);

    targetCtx.fillStyle = '#ffffff';
    const logoFontSize = Math.round(180 * scale);
    targetCtx.font = `black ${logoFontSize}px 'Lora', serif`;
    targetCtx.textAlign = 'center';
    targetCtx.textBaseline = 'middle';
    targetCtx.fillText('HOMELIKE', targetCanvas.width / 2, targetCanvas.height / 2);

    const targetImgData = targetCtx.getImageData(0, 0, targetCanvas.width, targetCanvas.height);
    const targetPixels = [];
    for (let y = 0; y < targetCanvas.height; y += 1) {
      for (let x = 0; x < targetCanvas.width; x += 1) {
        const i = (y * targetCanvas.width + x) * 4;
        if (targetImgData.data[i] > 100) {
          const px = (x / scale) - width / 2;
          const py = -(y / scale) + height / 2;
          targetPixels.push(px, py, (Math.random() - 0.5) * 15); 
        }
      }
    }

    // Map targets, velocities, and sizes
    const aTarget = new Float32Array(totalParticleCount * 3);
    const aRandom = new Float32Array(totalParticleCount * 3);
    const aSize = new Float32Array(totalParticleCount);

    const targetLen = targetPixels.length / 3;
    for (let i = 0; i < totalParticleCount; i++) {
      if (aIsStar[i] > 0.5) {
        aTarget[i * 3] = initialPositions[i * 3];
        aTarget[i * 3 + 1] = initialPositions[i * 3 + 1];
        aTarget[i * 3 + 2] = initialPositions[i * 3 + 2];
        aSize[i] = 0.5 + Math.random() * 2.0;
      } else {
        const tIdx = i % targetLen;
        aTarget[i * 3] = targetPixels[tIdx * 3];
        aTarget[i * 3 + 1] = targetPixels[tIdx * 3 + 1];
        aTarget[i * 3 + 2] = targetPixels[tIdx * 3 + 2];
        aSize[i] = 1.0 + Math.random() * 3.5;
      }

      aRandom[i * 3] = Math.random() - 0.5;
      aRandom[i * 3 + 1] = Math.random() - 0.5;
      aRandom[i * 3 + 2] = Math.random() - 0.5;
    }

    // 4. Setup Three.js scene and PerspectiveCamera for epic 3D camera move
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#580f1e');

    const fov = 45;
    const fovRad = (fov * Math.PI) / 360;
    const cameraDistance = height / (2 * Math.tan(fovRad));

    const camera = new THREE.PerspectiveCamera(fov, width / height, 1, 5000);
    camera.position.z = cameraDistance;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(initialPositions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.setAttribute('aTarget', new THREE.BufferAttribute(aTarget, 3));
    geometry.setAttribute('aRandom', new THREE.BufferAttribute(aRandom, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(aSize, 1));
    geometry.setAttribute('aIsStar', new THREE.Float32BufferAttribute(aIsStar, 1));

    const uniforms = {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uMorph: { value: 0 },
      uCollapse: { value: 0 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // 5. GSAP animation timeline with exact scene timings
    const tl = gsap.timeline({
      onComplete: () => {
        renderer.dispose();
        geometry.dispose();
        material.dispose();
        onComplete();
      }
    });

    // Object bridge to animate logo opacity state cleanly in GSAP
    const logoOpacityObj = { value: 0 };

    // Scene 1: Website visible (1.0 second)
    
    // Scene 2: Disintegration (1.0 second)
    tl.to(uniforms.uProgress, {
      value: 1.0,
      duration: 1.0,
      ease: 'power2.out',
      delay: 1.0,
      onStart: () => {
        gsap.to(scene.background, {
          r: 0,
          g: 0,
          b: 0,
          duration: 0.8,
        });
        
        gsap.to(camera.position, {
          z: cameraDistance * 1.25,
          x: 100,
          y: -50,
          duration: 1.5,
          ease: 'power2.out',
        });
      }
    });

    // Scene 3: Particle swirl cloud (1.0 second)
    tl.to(camera.position, {
      x: -100,
      y: 50,
      duration: 1.0,
      ease: 'sine.inOut',
    });

    // Scene 4: Particles organize and assemble into word "HOMELIKE" (2.0 seconds)
    tl.to(uniforms.uMorph, {
      value: 1.0,
      duration: 2.0,
      ease: 'power3.inOut',
      onStart: () => {
        gsap.to(camera.position, {
          z: cameraDistance,
          x: 0,
          y: 0,
          duration: 1.8,
          ease: 'power3.inOut',
        });
      }
    });

    // Scene 5: Hold particle word on screen (1.0 second)
    tl.to({}, { duration: 1.0 });

    // Scene 6: Crystallization into solid logo (1.0 second)
    tl.to(uniforms.uCollapse, {
      value: 1.0,
      duration: 1.0,
      ease: 'power2.inOut',
      onStart: () => {
        gsap.to(logoOpacityObj, {
          value: 1.0,
          duration: 1.0,
          ease: 'power2.inOut',
          onUpdate: () => {
            setLogoOpacity(logoOpacityObj.value);
          }
        });
        
        gsap.to(camera.position, {
          z: cameraDistance * 0.94,
          duration: 1.0,
          ease: 'power3.out',
        });
      }
    });

    // Scene 7: Hold solid logo (2.0 seconds)
    tl.to({}, { duration: 2.0 });

    // Scene 8: Homepage transition - fade out the overlay (0.9 seconds)
    tl.to(containerRef.current, {
      opacity: 0,
      duration: 0.9,
      ease: 'power2.out',
    });

    // 6. Animation loop
    let clock = new THREE.Clock();
    let animationFrameId;

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      uniforms.uTime.value = elapsedTime;

      camera.lookAt(new THREE.Vector3(0, 0, 0));

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // 7. Handle resize
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      
      const newDistance = height / (2 * Math.tan(fovRad));
      camera.position.z = newDistance;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[10000] w-full h-full bg-[#580f1e] overflow-hidden select-none pointer-events-none flex items-center justify-center"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* Final Reveal Logo overlay with Sakura Flower & Fire Burst Decoration */}
      {logoOpacity > 0 && (
        <div 
          style={{ opacity: logoOpacity }}
          className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none text-center px-4 overflow-hidden"
        >
          {/* Soft ambient back-glow */}
          <div className="absolute w-[600px] h-[600px] rounded-full bg-[#c23c21]/20 blur-[120px] -z-10 pointer-events-none" />
          <div className="absolute w-[350px] h-[350px] rounded-full bg-[#e5b567]/15 blur-[90px] -z-10 pointer-events-none" />

          {/* Shockwave Fire & Light Ring Burst */}
          <motion.div
            initial={{ scale: 0.2, opacity: 1, borderWidth: '6px' }}
            animate={{ scale: 2.6, opacity: 0, borderWidth: '0px' }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute w-72 h-72 rounded-full border-2 border-[#e5b567] shadow-[0_0_60px_#c23c21] pointer-events-none"
          />
          <motion.div
            initial={{ scale: 0.1, opacity: 0.9, borderWidth: '4px' }}
            animate={{ scale: 2.0, opacity: 0, borderWidth: '0px' }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
            className="absolute w-72 h-72 rounded-full border-2 border-[#ffb7c5] shadow-[0_0_40px_#ff9ebb] pointer-events-none"
          />

          {/* Bursting Sakura Flower Petals & Fiery Gold Sparks */}
          {[...Array(30)].map((_, i) => {
            const angle = (i / 30) * Math.PI * 2 + (Math.random() * 0.2 - 0.1);
            const distance = 160 + Math.random() * 280;
            const targetX = Math.cos(angle) * distance;
            const targetY = Math.sin(angle) * distance;
            const isPetal = i % 2 === 0;

            return (
              <motion.div
                key={`burst-${i}`}
                initial={{ 
                  x: 0, 
                  y: 0, 
                  opacity: 0, 
                  scale: 0,
                  rotate: 0 
                }}
                animate={{ 
                  x: [0, targetX, targetX * 1.25], 
                  y: [0, targetY, targetY + 90], // Petals fall down gracefully due to gravity
                  opacity: [0, 1, 0.8, 0], 
                  scale: isPetal ? [0, 1.4, 0.9] : [0, 1.6, 0.2],
                  rotate: [0, Math.random() * 360, Math.random() * 720]
                }}
                transition={{ 
                  duration: 2.5 + Math.random() * 1.0, 
                  ease: 'easeOut',
                  delay: Math.random() * 0.12
                }}
                className={`absolute pointer-events-none ${
                  isPetal 
                    ? 'w-4 h-6 bg-gradient-to-tr from-[#ff9ebb] via-[#c23c21] to-[#ffb7c5] rounded-[100%_0%_100%_0%] shadow-[0_0_15px_#ff9ebb]' 
                    : 'w-2.5 h-2.5 bg-gradient-to-r from-[#ffe49e] to-[#e5b567] rounded-full shadow-[0_0_18px_#e5b567]'
                }`}
              />
            );
          })}

          {/* Main Solid Logo Wordmark */}
          <motion.h1 
            initial={{ scale: 0.92, filter: 'blur(8px)' }}
            animate={{ scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontFamily: "'Lora', serif" }} 
            className="text-5xl sm:text-7xl md:text-8xl font-serif font-black uppercase select-none leading-none tracking-wider text-white drop-shadow-[0_4px_30px_rgba(255,255,255,0.4)] z-10"
          >
            HOME<span className="text-[#c23c21] drop-shadow-[0_0_35px_rgba(194,60,33,0.85)]">LIKE</span>
          </motion.h1>

          {/* Glowing Golden Accent Line */}
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '120px' }}
            transition={{ delay: 0.2, duration: 1.0 }}
            className="h-[1.5px] bg-gradient-to-r from-transparent via-[#e5b567] to-transparent mt-6 mb-4 z-10 shadow-[0_0_10px_#e5b567]" 
          />

          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-[10px] sm:text-xs font-serif tracking-[0.55em] text-[#e5b567] uppercase select-none ml-[0.55em] z-10 drop-shadow-[0_0_10px_rgba(229,181,103,0.5)]"
          >
            HOME OUTSIDE HOME
          </motion.p>
        </div>
      )}
    </div>
  );
}
