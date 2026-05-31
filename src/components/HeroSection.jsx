// import React, { useEffect, useRef } from 'react';
// import { gsap } from 'gsap';

// const HeroSection = () => {
//   const containerRef = useRef(null);
//   const imageRefs = useRef([]);

//   const hoverItems = [
//     { id: 1, url: "https://static.vecteezy.com/system/resources/previews/028/727/880/non_2x/waving-hand-icon-emoji-sticker-free-png.png", label: "Hey There!" },
//     { id: 2, url: "https://autumnscraftycorner.com/cdn/shop/products/whatchadoinsticker_1024x1024.png?v=1751575940", label: "together?" },
//     { id: 3, url: "https://images.vexels.com/media/users/3/145334/isolated/svg/2e30195bf9f92b8ee4f317be94c31558.svg", label: "media kit." }
//   ];

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       // Entrance: Fade up and scale into place
//       gsap.from(".animate-text", {
//         y: 150,
//         rotateX: -30,
//         opacity: 1,
//         duration: 1.5,
//         stagger: 0.15,
//         ease: "expo.out",
//       });

//       gsap.to(".work-highlight", {
//         y: -15,
//         duration: 2.5,
//         repeat: -1,
//         yoyo: true,
//         ease: "sine.inOut",
//       });

//       const textElements = document.querySelectorAll(".hover-trigger");
      
//       textElements.forEach((el, index) => {
//         const imageContainer = imageRefs.current[index];
//         const setX = gsap.quickSetter(imageContainer, "x", "px");
//         const setY = gsap.quickSetter(imageContainer, "y", "px");

//         const moveImage = (e) => {
//           setX(e.clientX);
//           setY(e.clientY);
//         };

//         const fade = gsap.to(imageContainer, {
//           autoAlpha: 1,
//           scale: 1.1,
//           duration: 0.4,
//           ease: "power3.out",
//           paused: true,
//         });

//         el.addEventListener("mouseenter", (e) => {
//           fade.play();
//           window.addEventListener("mousemove", moveImage);
//           gsap.to(".animate-text", { opacity: 1, duration: 0.4 });
//           gsap.to(el, { opacity: 1, duration: 0.2 });
//         });

//         el.addEventListener("mouseleave", () => {
//           fade.reverse();
//           window.removeEventListener("mousemove", moveImage);
//           gsap.to(".animate-text", { opacity: 1, duration: 0.4 });
//         });
//       });
//     }, containerRef);

//     return () => ctx.revert();
//   }, []);

//   // Shared classes for that "Tall" look
//   const tallTextClass = "animate-text text-[clamp(3.5rem,14vw,8rem)] font-black leading-[0.8] text-white tracking-tighter uppercase transition-opacity cursor-pointer transform scale-y-[1.25] origin-center";

//   return (
//     <section 
//       ref={containerRef}
//       className="relative min-h-screen bg-black flex flex-col items-center justify-center px-6 text-center select-none overflow-hidden cursor-default"
//     >
//       {/* Background Texture & Gradient */}
//       <div className="absolute inset-0 z-0 opacity-40 pointer-events-none" 
//            style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/natural-paper.png")` }}></div>
//       <div className="absolute inset-0 z-0"></div>

//       {/* Floating Images */}
//       {hoverItems.map((item, i) => (
//         <div
//           key={item.id}
//           ref={(el) => (imageRefs.current[i] = el)}
//           className="fixed top-0 left-0 w-72 h-58 pointer-events-none z-[100] opacity-0 invisible "
//           style={{ transform: 'translate(-50%, -50%)' }}
//         >
//           <img 
//             src={item.url} 
//             alt="preview" 
//             // className="w-full h-full object-cover shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] rounded-2xl border border-white/20"
//             className="w-full h-full object-contain rounded-2xl contain-content scale-[0.5]"
//           />
//         </div>
//       ))}

//       {/* Main Headline */}
//       <div className="max-w-7xl flex flex-col items-center z-10 perspective-1000">
        
//         <div className="py-4">
//           <h1 className={`${tallTextClass} hover-trigger`}>
//             Hey There!
//           </h1>
//         </div>

//         <div className="py-4 flex items-center">
//           <h1 className={`${tallTextClass} flex items-center`}>
//             <span className="work-highlight inline-block text-black [-webkit-text-stroke:4px_white] italic pr-6 relative transform -rotate-3">
//               Whatcha
//               <span className="absolute -top-4 -right-2 text-[2vw] text-white [-webkit-text-stroke:4px_black]">✦</span>
//             </span>
//             <span className="hover-trigger transition-opacity">doin'?</span>
//           </h1>
//         </div>

//         <div className="py-4">
//           <h1 className={`${tallTextClass} hover-trigger text-outline-thin`}>
//             Coding?
//           </h1>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;



import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const HeroSection = () => {
  const containerRef = useRef(null);
  const imageRefs = useRef([]);

  const hoverItems = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200",
      label: "Hey There",
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200",
      label: "Whatcha Doin",
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200",
      label: "Coding",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        y: 140,
        opacity: 0,
        duration: 1.4,
        stagger: 0.15,
        ease: "expo.out",
      });

      gsap.to(".floating-word", {
        y: -12,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      const triggers = document.querySelectorAll(".hover-trigger");

      triggers.forEach((trigger, index) => {
        const image = imageRefs.current[index];

        const showImage = () => {
          gsap.to(image, {
            autoAlpha: 1,
            scale: 1,
            duration: 0.5,
            ease: "power3.out",
          });

          const move = (e) => {
            gsap.to(image, {
              x: e.clientX,
              y: e.clientY,
              duration: 0.6,
              ease: "power3.out",
            });
          };

          window.addEventListener("mousemove", move);
          trigger.moveHandler = move;
        };

        const hideImage = () => {
          gsap.to(image, {
            autoAlpha: 0,
            scale: 0.85,
            duration: 0.4,
            ease: "power3.out",
          });

          window.removeEventListener(
            "mousemove",
            trigger.moveHandler
          );
        };

        trigger.addEventListener("mouseenter", showImage);
        trigger.addEventListener("mouseleave", hideImage);
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="
        relative
        min-h-screen
        bg-black
        overflow-hidden
        flex
        items-center
        justify-center
        px-6
      "
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      {/* Grain Texture */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'url("https://www.transparenttextures.com/patterns/noise.png")',
        }}
      />

      {/* Glow */}
      <div
        className="
          absolute
          w-[900px]
          h-[900px]
          rounded-full
          bg-white/10
          blur-[180px]
          opacity-30
        "
      />

      {/* Floating Preview Cards */}
      {hoverItems.map((item, index) => (
        <div
          key={item.id}
          ref={(el) => (imageRefs.current[index] = el)}
          className="
            fixed
            top-0
            left-0
            w-[380px]
            aspect-[4/5]
            pointer-events-none
            z-[100]
            opacity-0
            invisible
          "
          style={{
            transform: "translate(-50%, -50%) scale(0.85)",
          }}
        >
          <div
            className="
              h-60
              w-40
              overflow-hidden
              rounded-[32px]
              border
              border-white/10
              bg-white/5
              backdrop-blur-xl
              shadow-[0_30px_100px_rgba(0,0,0,0.5)]
            "
          >
            <img
              src={item.url}
              alt=""
              className="
                h-full
                w-full
                object-cover
                scale-110
              "
            />
          </div>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl text-center">

        <div
          className="
            mb-8
            uppercase
            tracking-[0.5em]
            text-xs
            text-neutral-500
          "
        >
          Creative Developer • Frontend Engineer • Designer
        </div>

        <div className="overflow-hidden">
          <h1
            className="
              hero-line
              hover-trigger
              text-white
              font-black
              leading-[0.85]
              tracking-[-0.08em]
              text-[clamp(4rem,13vw,11rem)]
            "
          >
            HEY THERE,
          </h1>
        </div>

        <div className="overflow-hidden">
          <h1
            className="
              hero-line
              text-[clamp(4rem,12vw,10rem)]
              leading-[0.85]
              tracking-[-0.06em]
              text-white
            "
          >
            <span
              className="
                floating-word
                mr-4
                italic
              "
              style={{
                fontFamily: "Cormorant Garamond, serif",
                WebkitTextStroke: "1.5px white",
                color: "transparent",
              }}
            >
              Whatcha
            </span>

            <span className="hover-trigger font-black">
              doin'?
            </span>
          </h1>
        </div>

        <div className="overflow-hidden">
          <h1
            className="
              hero-line
              text-[clamp(4rem,13vw,11rem)]
              leading-[0.85]
              tracking-[-0.08em]
              font-black
            "
          >
            <span className="text-neutral-500">
              Still
            </span>

            <span className="hover-trigger text-white ml-5">
              Coding?
            </span>
          </h1>
        </div>

        <p
          className="
            mt-10
            text-neutral-400
            max-w-xl
            mx-auto
            text-sm
            md:text-base
            leading-relaxed
          "
        >
          Building immersive digital experiences through
          thoughtful design, smooth interactions, and
          modern web technologies.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;