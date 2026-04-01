import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Theme } from '../types';

export const ThemeSelector: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { theme, setTheme } = useAppContext();

  const themes: { id: Theme; name: string; bg: string; text: string }[] = [
    { id: 'dark', name: 'Dark', bg: 'bg-gray-950', text: 'text-gray-100' },
    { id: 'light', name: 'Light', bg: 'bg-[#fdfbf7]', text: 'text-gray-900' },
    { id: 'midnight', name: 'Midnight', bg: 'bg-[#0b1120]', text: 'text-blue-50' },
    { id: 'sepia', name: 'Sepia', bg: 'bg-[#4a3728]', text: 'text-[#f4ecd8]' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-sm shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-white">Select Theme</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-white">
                <X size={24} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {themes.map(t => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTheme(t.id);
                    onClose();
                  }}
                  className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all ${
                    theme === t.id ? 'border-blue-500 scale-105' : 'border-transparent hover:border-gray-700'
                  } ${t.bg}`}
                >
                  <span className={`font-medium ${t.text}`}>{t.name}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
