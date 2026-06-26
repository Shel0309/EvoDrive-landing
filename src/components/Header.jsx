import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

export default function Header({ theme, toggleTheme }) {
  return (
    <header className="header-glass">
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => window.scrollTo(0,0)}>
            <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="EvoDrive Logo" style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
            <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 600, letterSpacing: '-0.5px', color: 'var(--text-main)' }}>
              EvoDrive
            </h2>
          </div>
        
        <nav className="header-nav">
          <a href="#about">О нас</a>
          <a href="#fuel">Продукты</a>
          <a href="#services">Сервисы</a>
          <a href="#locations">Локации</a>
        </nav>

        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>
    </header>
  );
}
