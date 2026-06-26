import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  { name: 'Alex M.', role: 'Tesla Model S Owner', text: 'Зарядка занимает ровно столько времени, чтобы насладиться идеальным эспрессо. Сервис просто на высоте.' },
  { name: 'Sarah J.', role: 'Porsche 911 GT3', text: 'Экотопливо EvoDrive дает моему двигателю максимальную мощность. И я знаю, что это с нулевым углеродным следом.' },
  { name: 'David R.', role: 'Tech Entrepreneur', text: 'Это не заправка, это клубный лаундж. Wi-Fi быстрее, чем у меня в офисе. Часто заезжаю просто поработать.' }
];

export default function Testimonials() {
  return (
    <section className="container" style={{ padding: '100px 24px', position: 'relative', zIndex: 10 }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '60px' }}
      >
        <h2 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>Отзывы резидентов</h2>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
        {reviews.map((rev, i) => (
          <motion.div
            key={i}
            className="glass-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -5, boxShadow: 'var(--glass-shadow)' }}
            style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            <div style={{ display: 'flex', gap: '4px' }}>
              {[...Array(5)].map((_, idx) => <Star key={idx} size={20} color="var(--accent-color)" fill="var(--accent-color)" />)}
            </div>
            <p style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontStyle: 'italic', flex: 1 }}>"{rev.text}"</p>
            <div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{rev.name}</h4>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{rev.role}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
