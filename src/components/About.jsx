import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="container" style={{ padding: '100px 24px', position: 'relative', zIndex: 10 }}>
      <div className="responsive-flex">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ flex: 1 }}
        >
          <span className="text-gradient" style={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px' }}>О нас</span>
          <h2 className="title-section">Заправка, на которой хочется задержаться</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: 1.8, marginBottom: '24px' }}>
            Мы в EvoDrive решили полностью переосмыслить привычный формат АЗС. Забудьте о запахе бензина на одежде, растворимом кофе и холодных помещениях. Мы строим современные хабы, объединяющие скорость гоночного пит-стопа и комфорт премиального лаунджа.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: 1.8 }}>
            Ваш автомобиль получает лучшее топливо — будь то высокооктановый АИ-100 с нашим фирменным пакетом моющих присадок или сверхбыстрая зарядка на 800V. А вы в это время наслаждаетесь спешелти кофе и блюдами ресторанного качества.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ flex: 1, display: 'flex', alignItems: 'center' }}
        >
          <div style={{ position: 'relative', padding: '20px 0 20px 40px', borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
            <Quote size={60} color="var(--accent-color)" style={{ position: 'absolute', top: '-10px', left: '10px', opacity: 0.1 }} />
            
            <h3 style={{ fontSize: '1.8rem', color: 'var(--text-main)', lineHeight: 1.6, marginBottom: '32px', fontWeight: 300, fontStyle: 'italic', position: 'relative', zIndex: 2 }}>
              «EvoDrive создавался с одной простой мыслью: сервис в дороге не должен быть компромиссом. Мы делаем остановку в пути лучшей частью вашего путешествия.»
            </h3>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ width: '70px', height: '70px', borderRadius: '50%', overflow: 'hidden', border: '2px solid var(--accent-color)', padding: '2px' }}>
                <img src={`${import.meta.env.BASE_URL}ceo.png`} alt="Алекс Рентон, CEO" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '1.2rem', color: 'var(--text-main)' }}>Алекс Рентон</div>
                <div style={{ color: 'var(--accent-color)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '4px' }}>Основатель EvoDrive</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
