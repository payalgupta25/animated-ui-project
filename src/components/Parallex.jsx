// import React, { useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";

// gsap.registerPlugin(ScrollTrigger, useGSAP);

// const cards = [
//   {
//     title: "Nature",
//     img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=2000",
//   },
//   {
//     title: "Ocean",
//     img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=2000",
//   },
//   {
//     title: "Forest",
//     img: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=2000",
//   },
// ];

// export default function Parallex() {
//   const container = useRef();

//   useGSAP(
//     () => {
//       gsap.utils.toArray(".parallax-img").forEach((img) => {
//         gsap.fromTo(
//           img,
//           { y: -80 },
//           {
//             y: 80,
//             ease: "none",
//             scrollTrigger: {
//               trigger: img,
//               start: "top bottom",
//               end: "bottom top",
//               scrub: 1,
//             },
//           }
//         );
//       });
//     },
//     { scope: container }
//   );

//   return (
//     <section
//       ref={container}
//       className="w-full py-32 bg-black flex justify-center"
//     >
//       <div className="w-[90%] max-w-6xl rounded-[40px] overflow-hidden border border-white/10 bg-white/[0.03] backdrop-blur-md">
//         {cards.map((card, index) => (
//           <div
//             key={index}
//             className="relative h-[500px] overflow-hidden border-b border-white/10"
//           >
//             <img
//               src={card.img}
//               alt=""
//               className="parallax-img absolute -top-[15%] left-0 h-[130%] w-full object-cover"
//             />

//             <div className="absolute inset-0 bg-black/40" />

//             <div className="relative z-10 flex h-full items-center justify-center">
//               <h2 className="text-white text-6xl font-bold tracking-tight">
//                 {card.title}
//               </h2>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }


import React, { useRef, useEffect } from "react";

const images = [
  {
    title: "Mountains",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=2000",
  },
  {
    title: "Ocean",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=2000",
  },
  {
    title: "Forest",
    url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=2000",
  },
  {
    title: "Desert",
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=2000",
  },
];

export default function Parallex() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    const handleScroll = () => {
      const sections = container.querySelectorAll(".parallax-section");

      sections.forEach((section) => {
        const img = section.querySelector(".parallax-image");

        const rect = section.getBoundingClientRect();
        const speed = rect.top * 2.1;

        img.style.transform = `translateY(${speed}px) scale(1.2)`;
      });
    };

    container.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="w-full flex justify-center py-20 bg-black">
      <div
        ref={containerRef}
        className="
          h-[700px]
          w-[90%]
          max-w-6xl
          overflow-y-auto
          rounded-[40px]
          border
          border-white/10
          bg-neutral-950
          shadow-[0_20px_80px_rgba(0,0,0,0.5)]
          scrollbar-none
        "
      >
        {images.map((item, i) => (
          <div
            key={i}
            className="parallax-section relative h-[700px] overflow-hidden"
          >
            <img
              src={item.url}
              alt=""
              className="
                parallax-image
                absolute
                inset-0
                h-[120%]
                w-full
                object-cover
                will-change-transform
              "
            />

            <div className="absolute inset-0 bg-black/40" />

            <div className="relative z-10 flex h-full items-center justify-center">
              <h1 className="text-white text-6xl md:text-8xl font-bold">
                {item.title}
              </h1>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}