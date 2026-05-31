import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Scroll = () => {
  const containerRef = useRef(null);
  const topSectionRef = useRef(null);
  const bottomSectionRef = useRef(null);
  const bottleRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=100%", // Scroll distance
        scrub: true,
        pin: true, // Keeps the whole thing in view while revealing
      }
    });

    // The core effect: Clipping the top layer away
    tl.to(topSectionRef.current, {
      clipPath: "inset(0% 0% 100% 0%)", 
      ease: "none"
    });

    // Subtle parallax for the bottle image appearing
    tl.fromTo(bottleRef.current, 
      { y: 100, scale: 1.1 }, 
      { y: 0, scale: 1, ease: "none" }, 
      0 // Start at same time as clip
    );
  }, []);

  const sharedTextStyle = "text-[18vw] font-[1000] leading-[0.75] tracking-[-0.07em] uppercase text-center whitespace-nowrap";

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden">
      
      {/* 1. BOTTOM LAYER (Revealed: Dark Background, White Text, Bottle) */}
      <div 
        ref={bottomSectionRef}
        className="absolute inset-0 z-10 bg-[#0A0A0A] flex flex-col items-center justify-center overflow-hidden"
      >
        {/* The Product/Bottle Image */}
        <div ref={bottleRef} className="absolute inset-0 z-0 flex items-center justify-center px-20">
          <img 
            src="https://img.freepik.com/premium-photo/isolated-shot-whiskey-with-splash-black-background_288539-877.jpg" 
            alt="Product"
            className="h-[80%] object-contain opacity-80"
          />
        </div>

        {/* Revealed White Text */}
        <h1 className={`${sharedTextStyle} text-white relative z-10 mix-blend-difference tracking-wide`}>
          THE WIN
          {/* THE ONLY <br /> DESIGNER */}
        </h1>

        {/* Bottom Credits */}
        <div className="absolute bottom-10 w-full px-12 flex justify-between items-end text-white font-mono text-[10px] tracking-widest z-20">
          <p>MADE WITH LOVE © 2026</p>
          <div className="flex gap-4">
             <span className="w-4 h-4 bg-white rounded-full"></span>
             <span className="w-4 h-4 bg-white rounded-full"></span>
          </div>
        </div>
      </div>

      {/* 2. TOP LAYER (Hidden: Cream Background, Black Text) */}
      <div 
        ref={topSectionRef}
        className="absolute inset-0 z-20 bg-[#FDFBF0] flex flex-col items-center justify-center overflow-hidden"
        style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      >
        <div className="absolute top-10 font-mono text-[10px] text-zinc-500 tracking-[0.2em] text-center">
          <p>payalgupta425@gmail.com</p>
          <p>NEW DELHI, INDIA</p>
        </div>

        <h1 className={`${sharedTextStyle} text-black tracking-wide`}>
          IMAGINE
          {/* THE ONE <br /> DESIGNER */}
        </h1>
      </div>

    </div>
  );
};

export default Scroll;