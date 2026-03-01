import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, MessageSquare, User, Phone } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', whatsapp: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        // Fetch settings to get the WhatsApp number
        const setRes = await fetch('/api/settings');
        const settings = await setRes.json();
        const whatsappAdmin = settings.whatsapp || '244900000000';
        
        const waMessage = encodeURIComponent(`Olá JM LUXURY! ✨\n\nNova mensagem de contato:\n👤 *Nome:* ${formData.name}\n📱 *WhatsApp:* ${formData.whatsapp}\n\n💬 *Mensagem:* ${formData.message}`);
        window.open(`https://wa.me/${whatsappAdmin}?text=${waMessage}`, '_blank');

        setStatus('success');
        setFormData({ name: '', whatsapp: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contato" className="py-24 bg-zinc-900/20 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold uppercase tracking-[0.3em] text-xs mb-4 font-medium"
          >
            Fale Conosco
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-serif"
          >
            Entre em <span className="italic gold-text-gradient">Contato</span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-zinc-900 border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gold/60 ml-1">Nome Completo</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/40" />
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-luxury-black border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:border-gold/50 outline-none transition-all"
                    placeholder="Seu nome"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gold/60 ml-1">WhatsApp</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/40" />
                  <input
                    required
                    type="tel"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className="w-full bg-luxury-black border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:border-gold/50 outline-none transition-all"
                    placeholder="Ex: 244900000000"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gold/60 ml-1">Mensagem</label>
              <div className="relative">
                <MessageSquare className="absolute left-4 top-6 w-4 h-4 text-gold/40" />
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-luxury-black border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:border-gold/50 outline-none transition-all resize-none"
                  placeholder="Como podemos ajudar?"
                ></textarea>
              </div>
            </div>

            <button
              disabled={status === 'loading'}
              type="submit"
              className="w-full py-5 bg-gold text-luxury-black font-bold uppercase tracking-[0.2em] text-sm flex items-center justify-center gap-3 hover:bg-gold-light transition-all shadow-lg shadow-gold/20 disabled:opacity-50"
            >
              {status === 'loading' ? 'Enviando...' : (
                <>
                  <Send className="w-5 h-5" />
                  Enviar Mensagem
                </>
              )}
            </button>

            {status === 'success' && (
              <p className="text-center text-emerald-500 text-sm font-medium animate-pulse">
                Mensagem enviada com sucesso! Entraremos em contato em breve.
              </p>
            )}
            {status === 'error' && (
              <p className="text-center text-red-500 text-sm font-medium">
                Ocorreu um erro ao enviar. Tente novamente.
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
