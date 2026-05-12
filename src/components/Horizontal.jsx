
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const Horizontal = () => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = containerRef.current;
      const track = trackRef.current;

      const totalScroll = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${totalScroll}`,
          scrub: 1.5,
          pin: true,
          anticipatePin: 1,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-[500px] overflow-hidden bg-[#ececec]"
    >
      <div
        ref={trackRef}
        className="flex h-full w-max items-center whitespace-nowrap"
      >
        {/* Text Blocks */}
        <div className="flex items-center px-[8vw]">
          <h1 className="text-[18vw] font-light leading-none tracking-[-0.06em] text-black">
            So,
          </h1>
        </div>

        <div className="flex items-center px-[8vw]">
          <h1 className="text-[18vw] font-light leading-none tracking-[-0.06em] text-black">
            ready
          </h1>
        </div>

        <div className="flex items-center px-[8vw]">
          <h1 className="text-[18vw] font-light leading-none tracking-[-0.06em] text-black">
            for an
          </h1>
        </div>

        <div className="flex items-center px-[8vw]">
          <h1 className="text-[18vw] font-light leading-none tracking-[-0.06em] text-black">
            animation walkthrough?
          </h1>
        </div>

        {/* Loop Effect */}
        <div className="flex items-center px-[8vw]">
          <h1 className="text-[18vw] font-light leading-none tracking-[-0.06em] text-black">
            So,
          </h1>
        </div>

        <div className="flex items-center px-[8vw]">
          <h1 className="text-[18vw] font-light leading-none tracking-[-0.06em] text-black">
            ready?
          </h1>
        </div>
      </div>

      {/* Bottom Labels */}
      <div className="absolute bottom-6 left-6 text-[10px] font-medium uppercase tracking-[0.2em] text-black">
        [001] Learn GSAP ASAP
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-medium uppercase tracking-[0.2em] text-black">
        [002] PAYAL GUPTA 
      </div>

      <div className="absolute bottom-6 right-6 border border-black/20 bg-black px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-white">
        ● On Screen : Effect #001
      </div>
    </section>
  );
};

export default Horizontal;
