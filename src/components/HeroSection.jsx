import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const HeroSection = () => {
  const containerRef = useRef(null);
  const imageRefs = useRef([]);

  const hoverItems = [
    { id: 1, url: "https://static.vecteezy.com/system/resources/previews/028/727/880/non_2x/waving-hand-icon-emoji-sticker-free-png.png", label: "Hey There!" },
    // { id: 1, url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800", label: "Hey There!" },
    { id: 2, url: "https://images.unsplash.com/photo-1520038569969-98da7959fcbd?q=80&w=800", label: "together?" },
    { id: 3, url: "https://images.vexels.com/media/users/3/145334/isolated/svg/2e30195bf9f92b8ee4f317be94c31558.svg", label: "media kit." }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance: Fade up and scale into place
      gsap.from(".animate-text", {
        y: 150,
        rotateX: -30,
        opacity: 1,
        duration: 1.5,
        stagger: 0.15,
        ease: "expo.out",
      });

      gsap.to(".work-highlight", {
        y: -15,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      const textElements = document.querySelectorAll(".hover-trigger");
      
      textElements.forEach((el, index) => {
        const imageContainer = imageRefs.current[index];
        const setX = gsap.quickSetter(imageContainer, "x", "px");
        const setY = gsap.quickSetter(imageContainer, "y", "px");

        const moveImage = (e) => {
          setX(e.clientX);
          setY(e.clientY);
        };

        const fade = gsap.to(imageContainer, {
          autoAlpha: 1,
          scale: 1.1,
          duration: 0.4,
          ease: "power3.out",
          paused: true,
        });

        el.addEventListener("mouseenter", (e) => {
          fade.play();
          window.addEventListener("mousemove", moveImage);
          gsap.to(".animate-text", { opacity: 1, duration: 0.4 });
          gsap.to(el, { opacity: 1, duration: 0.2 });
        });

        el.addEventListener("mouseleave", () => {
          fade.reverse();
          window.removeEventListener("mousemove", moveImage);
          gsap.to(".animate-text", { opacity: 1, duration: 0.4 });
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Shared classes for that "Tall" look
  const tallTextClass = "animate-text text-[clamp(3.5rem,14vw,8rem)] font-black leading-[0.8] text-white tracking-tighter uppercase transition-opacity cursor-pointer transform scale-y-[1.25] origin-center";

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen bg-black flex flex-col items-center justify-center px-6 text-center select-none overflow-hidden cursor-default"
    >
      {/* Background Texture & Gradient */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none" 
           style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/natural-paper.png")` }}></div>
      <div className="absolute inset-0 z-0"></div>

      {/* Floating Images */}
      {hoverItems.map((item, i) => (
        <div
          key={item.id}
          ref={(el) => (imageRefs.current[i] = el)}
          className="fixed top-0 left-0 w-72 h-58 pointer-events-none z-[100] opacity-0 invisible "
          style={{ transform: 'translate(-50%, -50%)' }}
        >
          <img 
            src={item.url} 
            alt="preview" 
            // className="w-full h-full object-cover shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] rounded-2xl border border-white/20"
            className="w-full h-full object-contain rounded-2xl contain-content scale-[0.5]"
          />
        </div>
      ))}

      {/* Main Headline */}
      <div className="max-w-7xl flex flex-col items-center z-10 perspective-1000">
        
        <div className="py-4">
          <h1 className={`${tallTextClass} hover-trigger`}>
            Hey There!
          </h1>
        </div>

        <div className="py-4 flex items-center">
          <h1 className={`${tallTextClass} flex items-center`}>
            <span className="work-highlight inline-block text-[#c5a34d] italic pr-6 relative transform -rotate-3">
              Whatcha
              <span className="absolute -top-4 -right-2 text-[2vw] text-white/10 ">✦</span>
            </span>
            <span className="hover-trigger transition-opacity">doin'?</span>
          </h1>
        </div>

        <div className="py-4">
          <h1 className={`${tallTextClass} hover-trigger text-outline-thin`}>
            Huhhh?
          </h1>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;