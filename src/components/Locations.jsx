import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const locations = ['Москва, Рублево-Успенское', 'Дубай, Sheikh Zayed Rd', 'Берлин, Kurfürstendamm', 'Токио, Shibuya', 'Майами, Ocean Drive'];

export default function Locations() {
  return (
    <section id="locations" className="container" style={{ padding: '100px 24px', position: 'relative', zIndex: 10 }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '60px' }}
      >
        <h2 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>Глобальное присутствие</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>Сотни станций EvoDrive по всему миру готовы обеспечить вас энергией, где бы вы ни находились.</p>
      </motion.div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
        {locations.map((loc, i) => (
          <motion.div
            key={i}
            className="glass-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            whileHover={{ scale: 1.05, borderColor: 'var(--accent-color)' }}
            style={{ padding: '24px 32px', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer' }}
          >
            <MapPin color="var(--accent-color)" size={24} />
            <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>{loc}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
