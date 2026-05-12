import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Gallery = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.gallery-item');
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=400%", 
          pin: true,
          scrub: 1,
        }
      });

      // THE CREATIVE MOVE: 
      // 1. Start all images small and centered.
      // 2. "Fan" them out to different corners so they are all visible.
      // 3. Finally, bring them back into a clean stack.
      
      tl.fromTo(items, 
        { scale: 0.5, opacity: 0, x: 0, y: 100 },
        { 
          scale: 1, 
          opacity: 1, 
          y: 0, 
          stagger: 0.2, 
          duration: 1, 
          ease: "power4.out" 
        }
      )
      // Fan out move - making sure all are seen
      .to(".item-1", { x: "-15vw", y: "-10vh", rotate: -8 }, "fan")
      .to(".item-2", { x: "15vw", y: "-5vh", rotate: 5 }, "fan")
      .to(".item-3", { x: "-10vw", y: "15vh", rotate: -5 }, "fan")
      .to(".item-4", { x: "10vw", y: "10vh", rotate: 10 }, "fan")
      
      // Final Stack move - bringing them into the "Ladder"
      .to(items, {
        x: 0,
        y: (i) => i * 40, // Stacks them slightly offset vertically
        rotate: (i) => i * -2,
        duration: 1,
        ease: "expo.inOut"
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const portfolioItems = [
    { id: 1, title: "Modern UI", img: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800" },
    { id: 2, title: "Motion", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800" },
    { id: 3, title: "Code Art", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800" },
    { id: 4, title: "UX Lab", img: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=800" },
  ];

  return (
    <section ref={containerRef} className="relative w-full h-screen bg-[#0a0a0a] flex flex-col md:flex-row items-center justify-between px-[10vw] overflow-hidden">
      
      {/* Dynamic Background Text - Adds "Creative" Depth */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h2 className="text-[25vw] font-black text-white/[0.02] uppercase leading-none">
          Portfolio
        </h2>
      </div>

      <div className="relative z-10 w-full md:w-1/2">
        <h1 className="text-white text-[8vw] md:text-[6vw] font-black leading-[0.9] tracking-tighter">
          CURATED<br/><span className="text-zinc-500">WORKS.</span>
        </h1>
        <p className="text-zinc-500 mt-6 text-sm uppercase tracking-widest font-bold max-w-xs">
          Showcasing specialized <span className="text-white">Frontend Interactions</span> & smooth motion design.
        </p>
      </div>

      <div className="relative w-full md:w-1/2 h-[60vh] flex items-center justify-center">
        {portfolioItems.map((item, i) => (
          <div 
            key={item.id}
            className={`gallery-item item-${i+1} absolute w-[280px] h-[380px] md:w-[20vw] md:h-[55vh] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 bg-zinc-900`}
          >
            <img 
              src={item.img} 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" 
              alt={item.title} 
            />
            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
              <span className="text-white text-xs font-bold tracking-widest uppercase">{item.title}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;