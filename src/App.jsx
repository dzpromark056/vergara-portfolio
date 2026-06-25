import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import DecorativePatterns from './components/DecorativePatterns';
import DesignPosterGallery from './components/DesignPoster';

import Lenis from 'lenis'

export default function App() {
  const [isDark, setIsDark] = useState(true);
  useEffect(()=>{
    // Initialize Lenis
const lenis = new Lenis();

// Use requestAnimationFrame to continuously update the scroll
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);
  })


  return (
    <div className={`${isDark ? 'bg-slate-950 text-white' : 'bg-white text-slate-950'} transition-colors duration-300 relative`}>
      <DecorativePatterns />
      <Navbar isDark={isDark} setIsDark={setIsDark} />
      <Hero isDark={isDark} />
      <About isDark={isDark} />
      <Skills isDark={isDark} />
      <Projects isDark={isDark} />
      <Experience isDark={isDark} />
      <Contact isDark={isDark} />
      <DesignPosterGallery />
      <Footer isDark={isDark} />
    </div>
  );
}