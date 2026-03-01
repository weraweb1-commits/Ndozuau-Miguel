import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageCircle, ChevronLeft, ChevronRight, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { Product, Settings } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface ProductDetailProps {
  product: Product | null;
  settings: Settings | null;
  onClose: () => void;
}

export default function ProductDetail({ product, settings, onClose }: ProductDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  
  if (!product) return null;

  const allImages = [product.image, ...product.additionalImages];

  const handleWhatsApp = () => {
    const whatsapp = settings?.whatsapp || WHATSAPP_NUMBER;
    const message = encodeURIComponent(`Olá, gostaria de encomendar a bolsa ${product.name} da JM LUXURY.`);
    window.open(`https://wa.me/${whatsapp}?text=${message}`, '_blank');
  };

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-luxury-black/95 backdrop-blur-xl"
          ></motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-6xl bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-20 p-2 bg-luxury-black/50 rounded-full text-white hover:text-gold transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Image Section */}
            <div className="relative w-full md:w-1/2 h-[40vh] md:h-auto bg-black">
              <img
                src={allImages[currentImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {allImages.length > 1 && (
                <>
                  <button 
                    onClick={(e) => { e.stopPropagation(); prevImage(); }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-luxury-black/50 rounded-full text-white hover:text-gold"
                  >
                    <ChevronLeft />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); nextImage(); }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-luxury-black/50 rounded-full text-white hover:text-gold"
                  >
                    <ChevronRight />
                  </button>
                  
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                    {allImages.map((_, idx) => (
                      <div 
                        key={idx}
                        className={`w-2 h-2 rounded-full transition-all ${idx === currentImageIndex ? 'bg-gold w-6' : 'bg-white/30'}`}
                      ></div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Info Section */}
            <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
              <div className="mb-8">
                <p className="text-gold uppercase tracking-[0.3em] text-xs mb-2 font-medium">{product.category}</p>
                <h2 className="text-4xl font-serif mb-4">{product.name}</h2>
                <p className="text-3xl font-serif text-gold mb-6">{product.price.toLocaleString('pt-AO')} AOA</p>
                <div className="h-[1px] w-20 bg-gold mb-8"></div>
                <p className="text-zinc-400 leading-relaxed mb-8 text-lg italic">
                  "{product.description}"
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
                <div className="flex flex-col items-center text-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-gold" />
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500">Qualidade Premium</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <Truck className="w-6 h-6 text-gold" />
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500">Entrega em Angola</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <MapPin className="w-6 h-6 text-gold" />
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500">Showroom Luanda</span>
                </div>
              </div>

              <button
                onClick={handleWhatsApp}
                className="w-full py-5 bg-gold text-luxury-black font-bold uppercase tracking-[0.2em] text-sm flex items-center justify-center gap-3 hover:bg-gold-light transition-all shadow-lg shadow-gold/20"
              >
                <MessageCircle className="w-6 h-6" />
                Encomendar pelo WhatsApp
              </button>
              
              <p className="text-center mt-6 text-[10px] text-zinc-500 uppercase tracking-widest">
                Atendimento personalizado e seguro
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
