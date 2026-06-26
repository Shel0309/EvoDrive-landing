import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Canvas3D from './Canvas3D';
import FindStationModal from './FindStationModal';

export default function Hero({ theme }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="hero" style={{ position: 'relative', width: '100%', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      
      {/* 3D Sphere Background - Restricted to Hero! */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
        <Canvas3D theme={theme} />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10, width: '100%' }}>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ maxWidth: '800px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <div style={{ height: '2px', width: '40px', background: 'var(--accent-color)' }}></div>
            <span className="text-gradient" style={{ fontWeight: 800, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '4px' }}>
              Премиум-заправки будущего
            </span>
          </div>

          <h1 className="title-hero">
            Энергия<br/>Вашего Движения
          </h1>
          
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '40px', lineHeight: 1.6, maxWidth: '500px' }}>
            Инновационная сеть заправок EvoDrive. Идеальный синтез экологичности, скорости и безупречного сервиса.
          </p>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
              onClick={() => setIsModalOpen(true)}
            >
              Найти заправку <ArrowRight size={20} />
            </motion.button>
            <motion.a 
              href="#services"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass-panel"
              style={{ textDecoration: 'none', padding: '16px 32px', borderRadius: '50px', fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-main)', border: '1px solid var(--surface-border)' }}
            >
              Наши сервисы
            </motion.a>
          </div>
        </motion.div>
      </div>

      <FindStationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
