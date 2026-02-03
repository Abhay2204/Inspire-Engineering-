import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Leadership from './components/Leadership';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';

function App() {
  return (
    <div className="font-sans text-brand-black bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Leadership />
        <Services />
        <Portfolio />
      </main>
      <Contact />
    </div>
  );
}

export default App;