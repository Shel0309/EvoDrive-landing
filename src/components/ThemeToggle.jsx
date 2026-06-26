import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <motion.button 
      onClick={toggleTheme}
      className="glass-panel"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '56px',
        height: '56px',
        border: '1px solid var(--surface-border)',
        cursor: 'pointer',
        color: 'var(--text-main)',
        borderRadius: '50%'
      }}
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === 'light' ? 0 : 180 }}
        transition={{ duration: 0.5, type: 'spring' }}
      >
        {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
      </motion.div>
    </motion.button>
  );
}
