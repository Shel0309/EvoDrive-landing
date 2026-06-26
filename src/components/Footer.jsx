import { motion } from 'framer-motion';
import { Send, Globe, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Спасибо за подписку! (Это заглушка)");
  };

  return (
    <footer style={{ background: 'var(--surface-color)', backdropFilter: 'blur(10px)', borderTop: '1px solid var(--surface-border)', padding: '80px 24px 40px', position: 'relative', zIndex: 10, marginTop: '100px' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '60px', marginBottom: '60px' }}>
        
        {/* Brand */}
        <div>
          <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '20px' }}>EvoDrive</h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '24px' }}>
            Сеть премиум-заправок нового поколения. Энергия, комфорт и устойчивое развитие в каждой детали.
          </p>
          <div style={{ display: 'flex', gap: '16px', color: 'var(--text-muted)' }}>
            <Globe style={{ cursor: 'pointer' }} />
            <Mail style={{ cursor: 'pointer' }} />
            <MessageCircle style={{ cursor: 'pointer' }} />
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Навигация</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {['О нас', 'Локации', 'Услуги', 'Экология', 'Контакты'].map((link) => (
              <li key={link}>
                <a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'var(--text-main)'} onMouseOut={e => e.target.style.color = 'var(--text-muted)'}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Новости компании</h4>
          <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Узнавайте первыми об открытии новых хабов и эксклюзивных предложениях.</p>
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px' }}>
            <input 
              type="email" 
              placeholder="Ваш E-mail" 
              required
              style={{ flex: 1, padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--surface-border)', background: 'transparent', color: 'var(--text-main)', fontFamily: 'Inter', outline: 'none' }}
            />
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              style={{ padding: '12px', borderRadius: '12px', border: 'none', background: 'var(--accent-gradient)', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <Send size={20} />
            </motion.button>
          </form>
        </div>
      </div>
      
      <div className="container" style={{ textAlign: 'center', paddingTop: '40px', borderTop: '1px solid var(--surface-border)', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        &copy; {new Date().getFullYear()} EvoDrive Networks. Все права защищены. Дизайн 2026.
      </div>
    </footer>
  );
}
