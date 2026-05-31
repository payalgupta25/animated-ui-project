import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TextImg = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    const wrappers = el.querySelectorAll('.img-reveal-wrapper');
    const images = el.querySelectorAll('.inner-img');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: "top top",
        end: "+=150%",
        pin: true,
        scrub: 1.5, // Increased scrub for that "heavy" smooth feel
      }
    });

    // Animate the "shutter" opening
    tl.to(wrappers, {
      width: "140px", // Exact rectangular width
      margin: "0 15px",
      opacity: 1,
      stagger: 0.1,
      ease: "power4.inOut"
    })
    // Subtle zoom-out effect on the image itself
    .from(images, {
      scale: 1.6,
      stagger: 0.1,
      ease: "power4.inOut"
    }, 0);

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="section-container">
      <div className="text-content">
        Let's build&nbsp;
        <div className="img-reveal-wrapper">
          <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80" className="inner-img" alt="" />
        </div> 
        digital experiences that&nbsp;
        <div className="img-reveal-wrapper">
          <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80" className="inner-img" alt="" />
        </div>
        inspire and move people&nbsp; 
        <br/>forward.
        <div className="img-reveal-wrapper">
          <img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=400&q=80" className="inner-img" alt="" />
        </div>
      </div>
    </div>
  );
};

export default TextImg;