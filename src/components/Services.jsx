import { motion } from 'framer-motion';
import { BatteryCharging, Coffee, Droplets, ShieldCheck } from 'lucide-react';

const services = [
  {
    id: 1,
    title: 'Ultra-Fast Charge',
    desc: 'Зарядка до 80% всего за 10 минут с помощью наших станций на 350 кВт.',
    icon: <BatteryCharging size={32} />
  },
  {
    id: 2,
    title: 'Premium Eco-Fuel',
    desc: 'Синтетическое углеродно-нейтральное топливо для максимальной производительности.',
    icon: <Droplets size={32} />
  },
  {
    id: 3,
    title: 'Evo Lounge',
    desc: 'Отдохните в премиальной лаундж-зоне с кофе от лучших бариста и быстрым Wi-Fi.',
    icon: <Coffee size={32} />
  },
  {
    id: 4,
    title: 'Smart Service',
    desc: 'Автоматическая диагностика автомобиля во время заправки.',
    icon: <ShieldCheck size={32} />
  }
];

export default function Services() {
  return (
    <section id="services" className="container" style={{ padding: '120px 24px', position: 'relative', zIndex: 10 }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ marginBottom: '60px', textAlign: 'center' }}
      >
        <h2 style={{ fontSize: '3rem', marginBottom: '16px' }}>Новый стандарт комфорта</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>Мы продумали каждую деталь, чтобы ваша остановка была идеальной.</p>
      </motion.div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '24px' 
      }}>
        {services.map((s, i) => (
          <motion.div
            key={s.id}
            className="glass-panel"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -10, boxShadow: 'var(--glass-shadow)' }}
            style={{ padding: '40px 32px', display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            <div style={{ 
              background: 'var(--accent-gradient)', 
              width: '64px', height: '64px', 
              borderRadius: '16px', 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white'
            }}>
              {s.icon}
            </div>
            <h3 style={{ fontSize: '1.5rem' }}>{s.title}</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
