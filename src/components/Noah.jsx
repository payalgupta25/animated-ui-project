// import React, { useEffect, useRef, useState } from 'react';
// import { gsap } from 'gsap';

// const Noah = () => {
//   const containerRef = useRef(null);
//   const [activeIndex, setActiveIndex] = useState(null);

//   const menuItems = [
//     { id: 1, title: "Art Direction", sub: "Identity", img: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800" },
//     { id: 2, title: "Branding", sub: "Strategy", img: "https://cocosolution.com/cmsAdmin/uploads/474a9c4561ee59de57cbf98308ed4615.jpg" },
//     { id: 3, title: "Webflow", sub: "Development", img: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=800" },
//     { id: 4, title: "UI/UX Design", sub: "Experience", img: "https://technoyuga.com/wp-content/w3-webp/uploads/2025/07/ui-ux-app-development.pngw3.webp" },
//     { id: 5, title: "GSAP Animations", sub: "Motion", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800" },
//   ];

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       // Entrance animation for text lines
//       gsap.from(".menu-item", {
//         y: 120,
//         opacity: 0,
//         duration: 1.2,
//         stagger: 0.1,
//         ease: "power4.out",
//       });
//     }, containerRef);

//     return () => ctx.revert();
//   }, []);

//   // Shared font class to ensure identical sizing for all items
//   const headingStyle = "text-[clamp(2rem,7vw,6rem)] font-black leading-[0.9] tracking-tighter uppercase transition-all duration-500 ease-out";

//   return (
//     <section 
//       ref={containerRef}
//       className="relative min-h-screen bg-[#0a0a0a] flex items-center justify-center px-12 md:px-24 overflow-hidden"
//     >
//       {/* UI DECORATION */}
//       <div className="absolute top-10 left-12 text-[#444] text-[10px] tracking-[0.3em] uppercase font-bold z-50">
//         HOVER OVER TeXTS
//       </div>

//       {/* LEFT SIDE: THE IMAGE GALLERY (Fixed Height to match Text Block) */}
//        <div className="hidden lg:block relative w-[30vw] h-[70vh] overflow-hidden rounded-lg bg-[#151515]">
//         {menuItems.map((item, index) => (
//           <div
//             key={item.id}
//             className={`absolute inset-0 transition-all duration-700 ease-expo ${
//               activeIndex === index ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-110 rotate-2"
//             }`}
//           >
//             <img 
//               src={item.img} 
//               alt={item.title} 
//               className="w-full h-full object-cover grayscale-[20%]"
//             />
            
//              <div className="absolute inset-0 bg-black/20" />
//           </div>
//         ))}
//       </div> 

//       {/* RIGHT SIDE: THE TEXT LIST */}
//       <nav className="flex flex-col ml-auto lg:ml-20 z-10 ">
//         {menuItems.map((item, index) => (
//           <div 
//             key={item.id} 
//             className="menu-item group py-1 flex items-baseline gap-6 cursor-pointer"
//             onMouseEnter={() => setActiveIndex(index)}
//             onMouseLeave={() => setActiveIndex(null)}
//           >
//             <h2 className={`
//               ${headingStyle}
//               ${activeIndex === index ? "text-white translate-x-4" : "text-white/10"}
//               ${activeIndex !== null && activeIndex !== index ? "opacity-30" : "opacity-100"}
//             `}>
//               {item.title}
//             </h2>
            
//             {/* Sub-label that slides in on hover */}
//             <span className={`
//               text-xs font-bold tracking-[0.2em] uppercase text-[#666] transition-all duration-500
//               ${activeIndex === index ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}
//             `}>
//               {item.sub}
//             </span>
//           </div>
//         ))}
//       </nav>

//       <div className="absolute bottom-10 right-12 text-[#444] text-[10px] tracking-[0.3em] uppercase font-bold">
//         Awesome??
//       </div>
//     </section>
//   );
// };

// export default Noah;


import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const Noah = () => {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);

  const menuItems = [
    { id: 1, title: "Art Direction", sub: "Identity", img: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800" },
    { id: 2, title: "Branding", sub: "Strategy", img: "https://cocosolution.com/cmsAdmin/uploads/474a9c4561ee59de57cbf98308ed4615.jpg" },
    { id: 3, title: "Webflow", sub: "Development", img: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=800" },
    { id: 4, title: "UI/UX Design", sub: "Experience", img: "https://technoyuga.com/wp-content/w3-webp/uploads/2025/07/ui-ux-app-development.pngw3.webp" },
    { id: 5, title: "GSAP Animations", sub: "Motion", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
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

  // Zorveen Specific Typography: Compressed, Tall, Tight
  const headingStyle = "text-[clamp(2.5rem,7vw,6.5rem)] font-black leading-[0.85] tracking-[-0.04em] uppercase transition-all duration-500 ease-out transform scale-y-[1.15] origin-center";

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen bg-[#0a0a0a] flex items-center justify-center overflow-hidden"
    >
      {/* Dynamic Image Display - No reserved box */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {menuItems.map((item, index) => (
          <div
            key={item.id}
            className={`absolute left-[5%] top-1/2 -translate-y-1/2 w-[25vw] h-[65vh] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              activeIndex === index 
                ? "opacity-100 scale-100 translate-x-0 rotate-0" 
                : "opacity-0 scale-95 -translate-x-10 -rotate-2"
            }`}
          >
            <img 
              src={item.img} 
              alt={item.title} 
              className="w-full h-full object-cover rounded-sm shadow-2xl brightness-90"
            />
          </div>
        ))}
      </div>

      {/* Centered Navigation */}
      <nav className="relative z-10 flex flex-col items-center text-center">
        {menuItems.map((item, index) => (
          <div 
            key={item.id} 
            className="menu-item group py-2 flex items-center justify-center gap-10 cursor-pointer w-full"
            onMouseEnter={() => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            {/* The Text Line */}
            <div className="relative">
              <h2 className={`
                ${headingStyle}
                ${activeIndex === index ? "text-white" : "text-white/10"}
                ${activeIndex !== null && activeIndex !== index ? "opacity-80 blur-[1px]" : "opacity-100"}
              `}>
                {item.title}
              </h2>

              {/* Sidebar label (The 'Integration/Identity' text in the vid) */}
              <span className={`
                absolute -right-24 top-1/2 -translate-y-1/2 text-[10px] tracking-[0.3em] font-bold uppercase text-[#444] transition-all duration-500
                ${activeIndex === index ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}
              `}>
                {item.sub}
              </span>
            </div>
          </div>
        ))}
      </nav>

      {/* Decorative UI elements */}
      <div className="absolute top-10 w-full flex justify-between px-12 text-[#333] text-[10px] tracking-[0.4em] font-bold uppercase z-50">
        <span>Art Direction</span>
        <span>Menu</span>
        <span>Paris, FR</span>
      </div>

      <div className="absolute bottom-10 w-full flex justify-between px-12 text-[#333] text-[10px] tracking-[0.4em] font-bold uppercase">
        <span>Bold & Minimal</span>
        <span>© 2026</span>
      </div>
    </section>
  );
};

export default Noah;