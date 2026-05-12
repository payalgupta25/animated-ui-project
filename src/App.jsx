import { useState } from 'react'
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
function App() {

  return (
    <div>
      <HeroSection/>
      <Scroll/>
      <Horizontal/>
      <Noah/>
      <TextImg/>
      <Gallery/>
      {/* <Infinite/> */}
      {/* <Reveal
        text="SOHub"
        className='7xl font-bold'
        image="https://png.pngtree.com/png-vector/20230831/ourmid/pngtree-3d-fluid-amorphous-in-gradient-multiple-colors-png-image_9190542.png"/> */}
      <Footer/>
    </div>
  )
}

export default App
