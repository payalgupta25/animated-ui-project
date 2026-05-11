import React from 'react'
import { gsap } from "gsap";

function Infinite() {

    
// Set initial properties for hover-image divs
gsap.set('.hover-image', { 
  yPercent: -50, 
  xPercent: -50, 
  opacity: 0, 
  position: 'fixed', // Ensure the hover-image divs are fixed to the viewport
  top: 0,
  left: 0,
  visibility: 'hidden', // Hide the hover-image divs initially
});

// Map each hover-text to its corresponding hover-image div by index
const hoverTexts = document.querySelectorAll(".hover-text");
const hoverImages = document.querySelectorAll(".hover-image");

hoverTexts.forEach((el, index) => {
  const imageContainer = hoverImages[index],
        setX = gsap.quickSetter(imageContainer, "x", "px"),
        setY = gsap.quickSetter(imageContainer, "y", "px"),
        align = e => {
          setX(e.clientX);
          setY(e.clientY);
        },
        startFollow = () => document.addEventListener("mousemove", align),
        stopFollow = () => document.removeEventListener("mousemove", align),
        fade = gsap.to(imageContainer, {
          autoAlpha: 1, // Controls both opacity and visibility of the div
          duration: 0.2,
          ease: "power1.out",
          paused: true,
          onReverseComplete: stopFollow
        });

  el.addEventListener('mouseenter', (e) => {
    // Set visibility and start the fade-in animation for the hover-image div
    fade.play(); // Play the fade animation
    startFollow(); // Start following the mouse
    align(e); // Immediately position it under the cursor

    // Dim all normal text and other hover-text spans
    document.querySelectorAll('.intro-text span').forEach(span => {
      if (span !== el) {
        span.style.opacity = '0.25';  // Dim all other text
      }
    });

    // Ensure hovered text stays at full opacity
    el.style.opacity = '1';
  });

  el.addEventListener('mouseleave', () => {
    // Reverse the fade animation to hide the hover-image div
    fade.reverse();

    // Reset opacity for all text
    document.querySelectorAll('.intro-text span').forEach(span => {
      span.style.opacity = '1';  // Reset all text to full visibility
    });
  });
});


    return (
        <>
            <div className="hover-image beach">
    <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2973&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
            </div>
            <div className="hover-image sunset">
              <img src="https://images.unsplash.com/photo-1520038569969-98da7959fcbd?q=80&w=2971&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
            </div>  
            <div className="hover-image mountain">
              <img src="https://plus.unsplash.com/premium_photo-1676218968741-8179dd7e533f?q=80&w=2970&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
            </div>


            <div className="top-section"></div>
            <div className="container">
              <div className="intro-text">
                <div className="hero-text">
                  <span className="normal-text">Lorem ipsum </span>
                  <span className="hover-text hover-text-1">dolor sit amet,</span>
                  <span className="normal-text">consectetur adipiscing</span>
                  <span className="hover-text hover-text-2">elit sed do</span>
                  <span className="normal text">eiusmod tempor</span>
                  <span className="hover-text hover-text-3">incididunt ut labore</span>
                </div>
              </div>
            </div>
        </>
        )
    }

export default Infinite
