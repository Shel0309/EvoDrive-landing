import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, MapPin, Navigation, ArrowLeft, Coffee, Zap, Info } from 'lucide-react';

export default function FindStationModal({ isOpen, onClose }) {
  const [isScanning, setIsScanning] = useState(false);
  const [results, setResults] = useState([]);
  const [query, setQuery] = useState('');
  const [selectedStation, setSelectedStation] = useState(null);

  // Handle mock scan
  const handleScan = () => {
    if (query.trim() === '') setQuery('Текущая геопозиция');
    setIsScanning(true);
    setResults([]);
    setSelectedStation(null);
    setTimeout(() => {
      setIsScanning(false);
      setResults([
        { id: 1, name: 'EvoDrive Центральная', distance: '1.2 км', available: true, image: `${import.meta.env.BASE_URL}stations/1.png`, desc: 'Флагманская АЗС в центре города. Доступны АИ-100, АИ-95 и быстрые зарядки. Работает круглосуточная кофейня и зона отдыха с панорамными окнами.' },
        { id: 2, name: 'EvoDrive Пригородная', distance: '5.8 км', available: true, image: `${import.meta.env.BASE_URL}stations/2.png`, desc: 'Удобная станция в спальном районе. Полный спектр топлива и просторная парковка. В магазине всегда свежая выпечка и горячий кофе.' },
        { id: 3, name: 'EvoDrive Трасса М4', distance: '12.4 км', available: true, image: `${import.meta.env.BASE_URL}stations/3.png`, desc: 'Крупный заправочный комплекс на шоссе. Большая стоянка для большегрузов, душ, ресторан и сверхбыстрые зарядные терминалы.' },
        { id: 4, name: 'EvoDrive Сити-Парк', distance: '15.1 км', available: false, image: `${import.meta.env.BASE_URL}stations/4.png`, desc: 'Современная городская станция с акцентом на экологичность. Мойка самообслуживания, станция подкачки шин и премиальный магазин.' },
      ]);
    }, 1500);
  };

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setResults([]);
      setIsScanning(false);
      setSelectedStation(null);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(10px)', padding: '24px'
          }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 50 }}
            layout
            className="glass-panel"
            style={{
              width: '100%', maxWidth: '600px', background: 'var(--surface-color)',
              borderRadius: '24px', padding: selectedStation ? '0' : '32px', position: 'relative', overflow: 'hidden',
              border: '1px solid var(--accent-color)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Detail View */}
            {selectedStation ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                <div style={{ position: 'relative', height: '250px', width: '100%' }}>
                  <img src={selectedStation.image} alt={selectedStation.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), transparent, rgba(0,0,0,0.8))' }}></div>
                  
                  <button onClick={() => setSelectedStation(null)} style={{ position: 'absolute', top: '24px', left: '24px', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)', border: 'none', color: '#fff', cursor: 'pointer', padding: '8px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ArrowLeft size={20} />
                  </button>
                  <button onClick={onClose} style={{ position: 'absolute', top: '24px', right: '24px', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)', border: 'none', color: '#fff', cursor: 'pointer', padding: '8px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <X size={20} />
                  </button>

                  <div style={{ position: 'absolute', bottom: '24px', left: '24px', right: '24px' }}>
                    <h2 style={{ fontSize: '2rem', color: '#fff', margin: '0 0 8px 0' }}>{selectedStation.name}</h2>
                    <div style={{ display: 'flex', gap: '16px', color: '#ccc', fontSize: '0.9rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={16} color="var(--accent-color)" /> {selectedStation.distance}</span>
                      <span style={{ color: selectedStation.available ? '#10b981' : '#ef4444' }}>{selectedStation.available ? 'Открыто 24/7' : 'Временно закрыто'}</span>
                    </div>
                  </div>
                </div>

                <div style={{ padding: '32px' }}>
                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '24px' }}>
                    {selectedStation.desc}
                  </p>

                  <div style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
                    <div style={{ flex: 1, background: 'var(--bg-color)', padding: '16px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px', border: '1px solid var(--surface-border)' }}>
                      <Coffee color="var(--accent-color)" />
                      <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>Кафе & Магазин</span>
                    </div>
                    <div style={{ flex: 1, background: 'var(--bg-color)', padding: '16px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px', border: '1px solid var(--surface-border)' }}>
                      <Zap color="var(--accent-color)" />
                      <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>Зарядки 800V</span>
                    </div>
                  </div>

                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary"
                    style={{ width: '100%', padding: '16px', fontSize: '1.1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
                  >
                    <Navigation size={20} />
                    Построить маршрут
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              /* Search View */
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <button onClick={onClose} style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.2s' }} onMouseOver={e=>e.currentTarget.style.color='var(--text-main)'} onMouseOut={e=>e.currentTarget.style.color='var(--text-muted)'}>
                  <X size={24} />
                </button>

                <h2 style={{ fontSize: '1.8rem', marginBottom: '24px', color: 'var(--text-main)' }}>Найти заправку</h2>

                <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
                  <div style={{ flex: 1, position: 'relative' }}>
                    <Search size={20} color="var(--text-muted)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input 
                      type="text" 
                      placeholder="Город, улица или индекс..." 
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleScan()}
                      style={{
                        width: '100%', padding: '16px 16px 16px 48px', borderRadius: '12px',
                        background: 'var(--bg-color)', border: '1px solid var(--surface-border)',
                        color: 'var(--text-main)', fontSize: '1rem', outline: 'none',
                        boxSizing: 'border-box'
                      }} 
                    />
                  </div>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary"
                    onClick={handleScan}
                    style={{ padding: '0 24px', display: 'flex', alignItems: 'center', gap: '8px' }}
                  >
                    <Navigation size={20} />
                    Рядом
                  </motion.button>
                </div>

                <div style={{ minHeight: '200px', display: 'flex', flexDirection: 'column' }}>
                  {isScanning ? (
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                      <motion.div
                        animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                        style={{ width: '80px', height: '80px', borderRadius: '50%', border: '3px solid var(--accent-color)', marginBottom: '16px' }}
                      />
                      <div style={{ color: 'var(--accent-color)', fontWeight: 600, fontSize: '1.1rem' }}>Поиск по спутникам...</div>
                    </div>
                  ) : results.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {results.map((r, i) => (
                        <motion.div 
                          key={r.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          whileHover={{ scale: 1.02, borderColor: 'var(--accent-color)' }}
                          onClick={() => setSelectedStation(r)}
                          style={{
                            padding: '16px', borderRadius: '12px', border: '1px solid var(--surface-border)',
                            background: 'var(--bg-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            cursor: 'pointer', transition: 'border-color 0.3s'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <MapPin color={r.available ? 'var(--accent-color)' : 'var(--text-muted)'} size={24} />
                            <div>
                              <div style={{ fontWeight: 600, fontSize: '1.1rem', color: 'var(--text-main)' }}>{r.name}</div>
                              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{r.available ? 'Открыто 24/7' : 'Временно закрыто'}</div>
                            </div>
                          </div>
                          <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>{r.distance}</div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.6 }}>
                      Введите адрес или нажмите "Рядом", <br/>чтобы найти ближайшие станции EvoDrive
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
