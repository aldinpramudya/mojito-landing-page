import { ScrollTrigger, SplitText } from 'gsap/all';
import gsap from 'gsap';
import React from 'react'

// Navbar Component
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx';
import Cocktails from './components/Cocktails.jsx';
import About from './components/About.jsx';
import Art from './components/Art.jsx';
import Menu from './components/Menu.jsx';
import Footer from './components/Footer.jsx';

// Global Use
gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <Cocktails />  
      <About />
      <Art />
      <Menu />
      <Footer />
    </main>
  )
}

export default App