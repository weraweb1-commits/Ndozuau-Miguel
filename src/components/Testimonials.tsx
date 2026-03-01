import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, Play } from 'lucide-react';
import { Testimonial } from '../types';

export default function Testimonials() {
  const [testimonials, setTestimonials] = React.useState<Testimonial[]>([]);

  React.useEffect(() => {
    fetch('/api/testimonials')
      .then(res => res.json())
      .then(data => setTestimonials(data));
  }, []);

  return (
    <section id="depoimentos" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold uppercase tracking-[0.3em] text-xs mb-4 font-medium"
          >
            Vozes da Elegância
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-serif"
          >
            O que nossas <span className="italic gold-text-gradient">clientes</span> dizem
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-900/40 border border-white/5 rounded-3xl relative overflow-hidden group"
            >
              {testimonial.mediaUrl && (
                <div className="h-48 w-full overflow-hidden relative">
                  {testimonial.mediaType === 'video' ? (
                    <div className="w-full h-full bg-black flex items-center justify-center">
                      <video 
                        src={testimonial.mediaUrl} 
                        className="w-full h-full object-cover opacity-60"
                        muted
                        loop
                        playsInline
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-gold/20 backdrop-blur-sm flex items-center justify-center text-gold border border-gold/40">
                          <Play size={20} fill="currentColor" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <img 
                      src={testimonial.mediaUrl} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent"></div>
                </div>
              )}

              <div className="p-10 pt-6">
                <Quote className="absolute top-6 right-8 w-10 h-10 text-gold/10" />
                
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < testimonial.rating ? 'fill-gold text-gold' : 'text-zinc-700'}`} 
                    />
                  ))}
                </div>
                
                <p className="text-zinc-400 italic mb-8 leading-relaxed">
                  "{testimonial.comment}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-serif text-lg">{testimonial.name}</h4>
                    <p className="text-[10px] text-gold/60 uppercase tracking-widest">Cliente Verificada</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
