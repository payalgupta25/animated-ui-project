// import React, { useEffect, useRef } from 'react';
// import { gsap } from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';

// gsap.registerPlugin(ScrollTrigger);

// const Gallery = () => {
//   const containerRef = useRef(null);
//   const galleryRef = useRef(null);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       const items = gsap.utils.toArray('.gallery-item');
      
//       // The "Ladder" Animation
//       // We animate them from a shifted Y position to their natural position
//       gsap.fromTo(items, 
//         { y: (i) => i * 400 }, // Initial staggered vertical offset
//         {
//           y: 0,
//           ease: "none",
//           scrollTrigger: {
//             trigger: containerRef.current,
//             start: "top top",
//             end: "+=3000", // Controls how long the stacking takes
//             scrub: 1,
//             pin: true, // Pins the container while items stack
//           }
//         }
//       );
//     }, containerRef);

//     return () => ctx.revert();
//   }, []);

//   const images = [
//     "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000",
//     "https://images.unsplash.com/photo-1539109132314-347506095d2e?q=80&w=1000",
//     "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000",
//     "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?q=80&w=1000"
//   ];

//   return (
//     <section ref={containerRef} className="gallery-section">
//       <div className="gallery-header">
//         <h2 className="gallery-title">CRAFTING<br/>CULTURE</h2>
//         <p className="gallery-subtitle">STYLING THE WORLD’S<br/>LEADING BRANDS.</p>
//       </div>

//       <div ref={galleryRef} className="gallery-grid">
//         {images.map((src, i) => (
//           <div key={i} className={`gallery-item item-${i}`}>
//             <img src={src} alt={`Fashion ${i}`} />
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Gallery;
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Gallery = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // We target the items for the "flying" effect
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=400%", // Feel of the scroll "length"
          pin: true,
          scrub: 1.5,
        }
      });

      // Fly-in animation: Horizontal (x) + Vertical (y) + Rotation
      tl.from(".item-1", { x: "80vw", y: "60vh", rotate: 15 }, 0)
        .from(".item-2", { x: "-80vw", y: "80vh", rotate: -15 }, 0.2)
        .from(".item-3", { x: "100vw", y: "40vh", rotate: 25 }, 0.4)
        .from(".item-4", { x: "-100vw", y: "100vh", rotate: -20 }, 0.6);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative w-full h-screen bg-black overflow-hidden flex items-center px-[8vw]"
    >
      {/* Left Side: Sticky Text */}
      <div className="flex-1 z-50">
        <h1 className="font-extrabold text-[9vw] leading-[0.8] tracking-tighter text-white font-inter">
          CRAFTING<br />CULTURE
        </h1>
        <p className="mt-8 font-bold text-sm uppercase tracking-widest text-gray-500">
          STYLING THE WORLD’S<br />LEADING BRANDS.
        </p>
      </div>

      {/* Right Side: The Ladder Stack */}
      <div className="flex-1 relative h-[80vh] w-full">
        {/* Item 1 */}
        <div className="item-1 absolute top-[5%] right-[5%] w-[320px] h-[450px] shadow-2xl rounded-xl overflow-hidden z-10">
          <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="" />
        </div>
        
        {/* Item 2 */}
        <div className="item-2 absolute top-[15%] right-[15%] w-[320px] h-[450px] shadow-2xl rounded-xl overflow-hidden z-20">
          <img src="https://images.unsplash.com/photo-1539109132314-347506095d2e?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="" />
        </div>

        {/* Item 3 */}
        <div className="item-4 absolute top-[25%] right-[2%] w-[320px] h-[450px] shadow-2xl rounded-xl overflow-hidden z-30">
          <img src="https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="" />
        </div>

        {/* Item 4 */}
        <div className="item-3 absolute top-[35%] right-[10%] w-[320px] h-[450px] shadow-2xl rounded-xl overflow-hidden z-40">
          <img src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="" />
        </div>
      </div>
    </section>
  );
};

export default Gallery;