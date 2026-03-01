import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, ShieldCheck, AlertCircle } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}

export default function LoginModal({ isOpen, onClose, onLogin }: LoginModalProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      onLogin();
      onClose();
      setPassword('');
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-zinc-900 border border-gold/20 p-8 rounded-3xl max-w-md w-full shadow-2xl overflow-hidden"
          >
            {/* Decorative background */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent"></div>
            
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center text-gold mx-auto mb-4 border border-gold/20">
                <Lock size={32} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-2">Área Restrita</h3>
              <p className="text-zinc-500 text-sm uppercase tracking-widest">Acesso exclusivo à gestão</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold ml-1">
                  Palavra-passe
                </label>
                <div className="relative">
                  <input
                    type="password"
                    autoFocus
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full bg-black border ${error ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-4 text-white outline-none focus:border-gold/50 transition-all text-center tracking-[0.5em] font-bold`}
                    placeholder="••••••••"
                  />
                  <p className="text-center mt-2 text-[8px] text-zinc-700 uppercase tracking-widest opacity-50">
                    Dica: admin123
                  </p>
                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute -bottom-6 left-0 right-0 text-center text-red-500 text-[10px] uppercase font-bold flex items-center justify-center gap-1"
                    >
                      <AlertCircle size={10} /> Senha incorreta
                    </motion.div>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gold text-luxury-black py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center gap-2 group shadow-lg shadow-gold/10"
              >
                <ShieldCheck size={20} className="group-hover:scale-110 transition-transform" />
                Entrar no Painel
              </button>
            </form>

            <p className="text-center mt-8 text-[10px] text-zinc-600 uppercase tracking-widest">
              JM LUXURY © {new Date().getFullYear()}
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
