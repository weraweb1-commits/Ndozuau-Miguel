import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Star, Share2, Check } from 'lucide-react';
import { Product } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  whatsapp?: string;
  onClick: (product: Product) => void;
}

export default function ProductCard({ product, onClick, whatsapp }: ProductCardProps) {
  const [copied, setCopied] = React.useState(false);

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const waNumber = whatsapp || WHATSAPP_NUMBER;
    const message = encodeURIComponent(`Olá, gostaria de encomendar a bolsa ${product.name} da JM LUXURY.`);
    window.open(`https://wa.me/${waNumber}?text=${message}`, '_blank');
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = `${window.location.origin}/product/${product.id}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group relative bg-zinc-900/50 border border-white/5 rounded-2xl overflow-hidden cursor-pointer"
      onClick={() => onClick(product)}
    >
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {product.isNew && (
          <span className="px-3 py-1 bg-gold text-luxury-black text-[10px] font-bold uppercase tracking-widest rounded-full">
            Novo
          </span>
        )}
        {product.isBestSeller && (
          <span className="px-3 py-1 bg-luxury-black/80 border border-gold text-gold text-[10px] font-bold uppercase tracking-widest rounded-full flex items-center gap-1">
            <Star className="w-3 h-3 fill-gold" /> Best Seller
          </span>
        )}
      </div>

      <button 
        onClick={handleShare}
        className="absolute top-4 right-4 z-10 p-2 bg-luxury-black/80 border border-white/10 text-white hover:text-gold rounded-full transition-all backdrop-blur-sm"
        title="Copiar Link"
      >
        {copied ? <Check size={14} className="text-emerald-500" /> : <Share2 size={14} />}
      </button>

      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-luxury-black/20 group-hover:bg-luxury-black/0 transition-colors duration-500"></div>
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="bg-luxury-black/80 backdrop-blur-sm px-6 py-3 border border-gold/30 text-gold text-xs uppercase tracking-widest">
            Ver Detalhes
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-6">
        <p className="text-[10px] text-gold/60 uppercase tracking-widest mb-1">{product.category}</p>
        <h3 className="text-xl font-serif mb-2 group-hover:text-gold transition-colors">{product.name}</h3>
        <p className="text-lg font-medium text-gold mb-6">
          {product.price.toLocaleString('pt-AO')} AOA
        </p>
        
        <button
          onClick={handleWhatsApp}
          className="w-full py-4 bg-transparent border border-gold/30 text-gold hover:bg-gold hover:text-luxury-black transition-all duration-300 flex items-center justify-center gap-2 uppercase text-xs font-bold tracking-widest"
        >
          <MessageCircle className="w-4 h-4" />
          Encomendar no WhatsApp
        </button>
      </div>
    </motion.div>
  );
}
