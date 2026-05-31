import { useState , useEffect} from 'react'
import './App.css'
import Footer from './components/Footer.jsx'
import Infinite from './components/Infinite.jsx'
import HeroSection from './components/HeroSection.jsx'
import Reveal from './components/Reveal.jsx'
import Noah from './components/Noah.jsx'
import Scroll from './components/Scroll.jsx'
import TextImg from './components/TextImg.jsx'
import Gallery from './components/Gallery.jsx'
import Horizontal from './components/Horizontal.jsx'
import Parallex from './components/Parallex.jsx'
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollTrigger } from "gsap/ScrollTrigger";

function App() {
  
  useEffect(() => {
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);
  }, []);

  return (
    <div>
      <HeroSection/>
      <Horizontal/>
      {/* <Reveal/> */}
      <Noah/>
      <Scroll/>
      <TextImg/>
      {/* <Infinite/> */}
      <Parallex/>
      <Footer/>
    </div>
  )
}

export default App
