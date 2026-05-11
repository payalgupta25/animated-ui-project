import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Reveal = () => {
  const footerRef = useRef(null);
  const textRef = useRef(null);
  const droneRef = useRef(null);

  useEffect(() => {
    // This creates the parallax for the text INSIDE the footer
    // as it is being revealed.
    gsap.fromTo(textRef.current, 
      { y: -100, opacity: 0 }, 
      {
        y: 0,
        opacity: 1,
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top bottom", // Starts when the footer top hits the screen bottom
          end: "bottom bottom", 
          scrub: true
        }
      }
    );

    // The 3D Drone/Object "Pop" effect
    gsap.fromTo(droneRef.current,
      { scale: 0.4, rotateX: 45, y: 100 },
      {
        scale: 1.2,
        rotateX: 0,
        y: 0,
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top bottom",
          end: "bottom bottom",
          scrub: 1
        }
      }
    );
  }, []);

  return (
    <div className="relative w-full">
      {/* 1. MAIN CONTENT SPACER 
          This is where your actual website content ends. 
          The 'clip-path' ensures the footer is hidden behind this layer.
      */}
      <div className="relative z-20 bg-white min-h-screen shadow-2xl">
         <div className="h-screen flex items-center justify-center">
            <h2 className="text-zinc-400 uppercase tracking-widest">Scroll down to reveal</h2>
         </div>
      </div>

      
      <footer
        ref={footerRef}
        className="sticky bottom-0 left-0 w-full h-[75vh] bg-[#F1F1F1] z-10 overflow-hidden flex flex-col justify-between p-12"
      >
        {/* Top Info */}
        <div className="flex justify-between items-start z-30">
         
        </div>

        {/* The Giant Background Text (Moves Parallax) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h1
            ref={textRef}
            className="text-[15vw] font-black text-white leading-none uppercase select-none"
            style={{ WebkitTextStroke: "1px #e2e2e2" }}
          >
            SOHub
          </h1>
        </div>

        {/* The 3D Object (Drone/UI Element) */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
           <div ref={droneRef} className="w-[500px] h-[400px] flex items-center justify-center text-zinc-500 font-mono italic">
              <img src="https://png.pngtree.com/png-vector/20230831/ourmid/pngtree-3d-fluid-amorphous-in-gradient-multiple-colors-png-image_9190542.png" className='h-[500px]' alt="" />
           </div>
        </div>

      </footer>
    </div>
  );
};

export default Reveal;

