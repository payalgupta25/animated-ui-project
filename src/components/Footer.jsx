// import React, { useEffect, useRef } from 'react';
// import { gsap } from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';

// gsap.registerPlugin(ScrollTrigger);

// const Footer = () => {
//   const containerRef = useRef(null);
//   const giantTextRef = useRef(null);

//   useEffect(() => {
//     // 1. Text Movement (Parallax)
//     gsap.fromTo(
//       giantTextRef.current,
//       { y: "20%", opacity: 0 },
//       {
//         y: "-10%",
//         opacity: 1,
//         ease: "none",
//         scrollTrigger: {
//           trigger: containerRef.current,
//           start: "top bottom", 
//           end: "bottom bottom",
//           scrub: 0.5,
//         },
//       }
//     );

//     // 2. Background Color Shift (Makes it feel 'Deep')
//     gsap.to(containerRef.current, {
//       backgroundColor: "#0a0a0a",
//       scrollTrigger: {
//         trigger: containerRef.current,
//         start: "top center",
//         scrub: true,
//       }
//     });
//   }, []);

//   return (
//     <footer 
//       ref={containerRef}
//       /* Changed to h-[75vh] for exactly 3/4 height */
//       className="relative h-[75vh] w-full bg-[#111] text-[#a1a1a1] px-8 md:px-16 overflow-hidden flex flex-col justify-between"
//     >
//       {/* Top Detail - Thin Technical Line */}
//       <div className="w-full pt-12 flex justify-between items-start z-20 mix-blend-difference">
//         <div className="font-mono text-[10px] tracking-widest leading-loose">
//           <p>DESIGN & DEVELOPMENT</p>
//           <p>PORTFOLIO © 2026</p>
//         </div>
//         <div className="font-mono text-[10px] tracking-widest text-right">
//           <p>BASED IN DELHI, IN</p>
//           <p className="text-white">STATUS: AVAILABLE</p>
//         </div>
//       </div>

//       {/* Middle Content - Minimalist center */}
//       <div className="flex flex-col items-center justify-center text-center z-20">
//         <div className="group cursor-pointer">
//            <p className="text-[10px] mb-4 tracking-[0.4em] font-mono opacity-50 group-hover:opacity-100 transition-opacity">
//              WANT TO CHAT?
//            </p>
//            <h2 className="text-4xl md:text-6xl font-light tracking-tighter text-white">
//              SAY HELLO
//            </h2>
//         </div>
//       </div>

//       {/* Bottom Footer Credits */}
//       <div className="w-full pb-10 flex justify-between items-end z-20 font-mono text-[9px] uppercase tracking-[0.2em]">
//         <div className="flex gap-8">
//           <a href="#" className="hover:text-white transition-colors">Instagram</a>
//           <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
//           <a href="#" className="hover:text-white transition-colors">Twitter</a>
//         </div>
//         <p className="hidden md:block">Scroll to explore</p>
//       </div>

//       {/* The "Big Big Text" Layer */}
//       <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//         <h1 
//           ref={giantTextRef}
//           className="text-[35vw] leading-none font-black text-[#181818] select-none whitespace-nowrap will-change-transform"
//           style={{ 
//             letterSpacing: '-0.07em',
//             textShadow: '0 0 40px rgba(0,0,0,0.5)' 
//           }}
//         >
//           follow
//         </h1>
//       </div>
      
//       {/* Grainy Texture Overlay (Optional but Cool) */}
//       <div className="absolute inset-0 pointer-events-none opacity-[0.03] contrast-150 brightness-100 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
//     </footer>
//   );
// };

// export default Footer;

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);
  const helloRef = useRef(null);
  const glowRef = useRef(null);
  const emailRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background HELLO movement
      gsap.fromTo(
        helloRef.current,
        {
          yPercent: 30,
          opacity: 0,
        },
        {
          yPercent: -10,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );

      // Text reveal
      gsap.from(".footer-reveal", {
        y: 120,
        opacity: 0,
        duration: 1.3,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 75%",
        },
      });

      // Magnetic email
      const email = emailRef.current;

      const move = (e) => {
        const rect = email.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(email, {
          x: x * 0.15,
          y: y * 0.15,
          duration: 0.4,
          ease: "power3.out",
        });
      };

      const leave = () => {
        gsap.to(email, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: "elastic.out(1,0.4)",
        });
      };

      email.addEventListener("mousemove", move);
      email.addEventListener("mouseleave", leave);

      return () => {
        email.removeEventListener("mousemove", move);
        email.removeEventListener("mouseleave", leave);
      };
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    const rect = footerRef.current.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    gsap.to(glowRef.current, {
      x,
      y,
      duration: 0.5,
      ease: "power3.out",
    });
  };

  return (
    <footer
      ref={footerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-black overflow-hidden flex flex-col justify-center px-6 md:px-16"
    >
      {/* Cursor Glow */}
      <div
        ref={glowRef}
        className="
          absolute
          w-[500px]
          h-[500px]
          rounded-full
          bg-white/[0.05]
          blur-[120px]
          pointer-events-none
          -translate-x-1/2
          -translate-y-1/2
        "
      />

      {/* Giant Background Text */}
      <h1
        ref={helloRef}
        className="
          absolute
          inset-0
          flex
          items-center
          justify-center
          text-[32vw]
          font-black
          text-[#0d0d0d]
          tracking-[-0.08em]
          pointer-events-none
          select-none
        "
      >
        HELLO
      </h1>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">

        <div className="overflow-hidden">
          <p
            className="
              footer-reveal
              uppercase
              tracking-[0.4em]
              text-neutral-500
              text-xs
              mb-8
            "
          >
            Got an idea?
          </p>
        </div>

        <div className="overflow-hidden">
          <h2
            className="
              footer-reveal
              text-white
              font-black
              tracking-[-0.08em]
              leading-[0.9]
              text-[clamp(4rem,10vw,9rem)]
            "
          >
            LET'S MAKE
          </h2>
        </div>

        <div className="overflow-hidden">
          <h2
            className="
              footer-reveal
              text-neutral-400
              italic
              font-light
              tracking-[-0.06em]
              leading-[0.9]
              text-[clamp(4rem,10vw,9rem)]
            "
          >
            IT REAL.
          </h2>
        </div>

        {/* Email */}
        <div className="mt-16 overflow-hidden">
          <a
            ref={emailRef}
            href="https://mail.google.com/mail/u/0/#inbox?compose=jrjtXGjnDspLQzQDPtkhJzvxNkCwnvqMNLDWvxQWpjgbkwqxkGxHwtMKPLpvgjJdrrGvLJfn"
            className="
              footer-reveal
              inline-block
              text-white
              text-2xl
              md:text-4xl
              font-medium
              tracking-tight
              hover:text-neutral-300
              transition-colors
              cursor-pointer
            "
          >
            payalgupta425@gmail.com             
          </a>
        </div>

        {/* Divider */}
        <div
          className="
            footer-reveal
            w-full
            h-px
            bg-white/10
            my-16
          "
        />

        {/* Bottom */}
        <div
          className="
            footer-reveal
            flex
            flex-col
            md:flex-row
            justify-between
            gap-10
          "
        >
          <div>
            

            <p className="text-neutral-600 text-sm mt-2">
              Delhi, India
            </p>
          </div>

          <div className="flex gap-8 text-sm">
            <a
              href="https://github.com/payalgupta25"
              className="text-neutral-400 hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://payal-gupta.onrender.com"
              className="text-neutral-400 hover:text-white transition-colors"
            >
              Portfolio
            </a>

            <a
              href="https://www.linkedin.com/in/payal-gupta-6a681a291/"
              className="text-neutral-400 hover:text-white transition-colors"
            >
              LinkedIn
            </a>

            <a
              href="https://drive.google.com/file/d/1ZRxDG6PzuUFIs_h-EbXFXJzMOINJzqHi/view"
              className="text-neutral-400 hover:text-white transition-colors"
            >
              Resume
            </a>
          </div>

          <div className="text-neutral-600 text-sm">
            © 2026 Payal Gupta
          </div>
        </div>
      </div>

      {/* Noise Texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "url('https://www.transparenttextures.com/patterns/noise.png')",
        }}
      />
    </footer>
  );
};

export default Footer;