import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const Noah = () => {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);

  const menuItems = [
    { id: 1, title: "Art Direction", sub: "Identity", img: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800" },
    { id: 2, title: "Branding", sub: "Strategy", img: "https://cocosolution.com/cmsAdmin/uploads/474a9c4561ee59de57cbf98308ed4615.jpg" },
    { id: 3, title: "Webflow", sub: "Development", img: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=800" },
    { id: 4, title: "UI/UX Design", sub: "Experience", img: "https://cdn.prod.website-files.com/67e3b7dce5229f7187681205/689acb4c64b8162f6c2297cf_6863649582c44aec25d277b0_Screenshot%202025-07-01%20at%2010.00.59%E2%80%AFAM.webp" },
    { id: 5, title: "GSAP Animations", sub: "Motion", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation for text lines
      gsap.from(".menu-item", {
        y: 120,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: "power4.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Shared font class to ensure identical sizing for all items
  const headingStyle = "text-[clamp(2rem,7vw,6rem)] font-black leading-[0.9] tracking-tighter uppercase transition-all duration-500 ease-out";

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen bg-[#0a0a0a] flex items-center justify-center px-12 md:px-24 overflow-hidden"
    >
      {/* UI DECORATION */}
      <div className="absolute top-10 left-12 text-[#444] text-[10px] tracking-[0.3em] uppercase font-bold z-50">
        HOVER OVER TeXTS
      </div>

      {/* LEFT SIDE: THE IMAGE GALLERY (Fixed Height to match Text Block) */}
       <div className="hidden lg:block relative w-[30vw] h-[70vh] overflow-hidden rounded-lg bg-[#151515]">
        {menuItems.map((item, index) => (
          <div
            key={item.id}
            className={`absolute inset-0 transition-all duration-700 ease-expo ${
              activeIndex === index ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-110 rotate-2"
            }`}
          >
            <img 
              src={item.img} 
              alt={item.title} 
              className="w-full h-full object-cover grayscale-[20%]"
            />
            
             <div className="absolute inset-0 bg-black/20" />
          </div>
        ))}
      </div> 

      {/* RIGHT SIDE: THE TEXT LIST */}
      <nav className="flex flex-col ml-auto lg:ml-20 z-10 ">
        {menuItems.map((item, index) => (
          <div 
            key={item.id} 
            className="menu-item group py-1 flex items-baseline gap-6 cursor-pointer"
            onMouseEnter={() => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <h2 className={`
              ${headingStyle}
              ${activeIndex === index ? "text-white translate-x-4" : "text-white/10"}
              ${activeIndex !== null && activeIndex !== index ? "opacity-30" : "opacity-100"}
            `}>
              {item.title}
            </h2>
            
            {/* Sub-label that slides in on hover */}
            <span className={`
              text-xs font-bold tracking-[0.2em] uppercase text-[#666] transition-all duration-500
              ${activeIndex === index ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}
            `}>
              {item.sub}
            </span>
          </div>
        ))}
      </nav>

      <div className="absolute bottom-10 right-12 text-[#444] text-[10px] tracking-[0.3em] uppercase font-bold">
        Awesome??
      </div>
    </section>
  );
};

export default Noah;
