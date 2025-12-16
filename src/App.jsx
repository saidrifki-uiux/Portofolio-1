// App.jsx
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer'; // Import Footer
import './App.css';

export default function App(){
  return (
    <div className='app'>
      <Navbar />
      <Hero />
      <main>
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer /> {/* Gunakan komponen Footer */}
    </div>
  );
}