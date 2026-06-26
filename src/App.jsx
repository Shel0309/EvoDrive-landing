import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Fuel from './components/Fuel';
import Services from './components/Services';
import About from './components/About';
import Locations from './components/Locations';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="app-container" style={{ position: 'relative', width: '100%', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Global Ambient Background Orbs */}
      <div className="ambient-orb orb-1"></div>
      <div className="ambient-orb orb-2"></div>
      
      {/* Header outside Hero for stickiness */}
      <Header theme={theme} toggleTheme={toggleTheme} />

      <main style={{ position: 'relative', zIndex: 2 }}>
        <Hero theme={theme} />
        <About />
        <Fuel />
        <Services />
        <Locations />
        <Testimonials />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
