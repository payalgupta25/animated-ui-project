import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const containerRef = useRef(null);
  const giantTextRef = useRef(null);

  useEffect(() => {
    // 1. Text Movement (Parallax)
    gsap.fromTo(
      giantTextRef.current,
      { y: "20%", opacity: 0 },
      {
        y: "-10%",
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom", 
          end: "bottom bottom",
          scrub: 0.5,
        },
      }
    );

    // 2. Background Color Shift (Makes it feel 'Deep')
    gsap.to(containerRef.current, {
      backgroundColor: "#0a0a0a",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top center",
        scrub: true,
      }
    });
  }, []);

  return (
    <footer 
      ref={containerRef}
      /* Changed to h-[75vh] for exactly 3/4 height */
      className="relative h-[75vh] w-full bg-[#111] text-[#a1a1a1] px-8 md:px-16 overflow-hidden flex flex-col justify-between"
    >
      {/* Top Detail - Thin Technical Line */}
      <div className="w-full pt-12 flex justify-between items-start z-20 mix-blend-difference">
        <div className="font-mono text-[10px] tracking-widest leading-loose">
          <p>DESIGN & DEVELOPMENT</p>
          <p>PORTFOLIO © 2026</p>
        </div>
        <div className="font-mono text-[10px] tracking-widest text-right">
          <p>BASED IN DELHI, IN</p>
          <p className="text-white">STATUS: AVAILABLE</p>
        </div>
      </div>

      {/* Middle Content - Minimalist center */}
      <div className="flex flex-col items-center justify-center text-center z-20">
        <div className="group cursor-pointer">
           <p className="text-[10px] mb-4 tracking-[0.4em] font-mono opacity-50 group-hover:opacity-100 transition-opacity">
             WANT TO CHAT?
           </p>
           <h2 className="text-4xl md:text-6xl font-light tracking-tighter text-white">
             SAY HELLO
           </h2>
        </div>
      </div>

      {/* Bottom Footer Credits */}
      <div className="w-full pb-10 flex justify-between items-end z-20 font-mono text-[9px] uppercase tracking-[0.2em]">
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
        </div>
        <p className="hidden md:block">Scroll to explore</p>
      </div>

      {/* The "Big Big Text" Layer */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1 
          ref={giantTextRef}
          className="text-[35vw] leading-none font-black text-[#181818] select-none whitespace-nowrap will-change-transform"
          style={{ 
            letterSpacing: '-0.07em',
            textShadow: '0 0 40px rgba(0,0,0,0.5)' 
          }}
        >
          follow
        </h1>
      </div>
      
      {/* Grainy Texture Overlay (Optional but Cool) */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] contrast-150 brightness-100 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    </footer>
  );
};

export default Footer;

