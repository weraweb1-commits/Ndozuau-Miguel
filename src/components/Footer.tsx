import React from 'react';
import { Instagram, MessageCircle, MapPin, Mail, Phone, ArrowUp, Lock } from 'lucide-react';
import { BRAND_NAME, INSTAGRAM_HANDLE, WHATSAPP_NUMBER } from '../constants';
import { Settings } from '../types';

interface FooterProps {
  settings: Settings | null;
  onAdminClick: () => void;
}

export default function Footer({ settings, onAdminClick }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsapp = settings?.whatsapp || WHATSAPP_NUMBER;
  const instagram = settings?.instagram || INSTAGRAM_HANDLE;

  return (
    <footer className="bg-luxury-black pt-24 pb-12 border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-serif font-bold tracking-widest gold-text-gradient mb-6">
              {BRAND_NAME}
            </h2>
            <p className="text-zinc-500 max-w-md mb-8 leading-relaxed">
              Especialistas em curadoria de bolsas de luxo para mulheres que não abrem mão da elegância e presença. Exclusividade em cada detalhe, direto para o seu closet em Angola.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold hover:bg-gold hover:text-luxury-black transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold hover:bg-gold hover:text-luxury-black transition-all">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold uppercase tracking-widest text-xs font-bold mb-6">Navegação</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-zinc-500 hover:text-gold transition-colors text-sm">Início</a></li>
              <li><a href="#colecao" className="text-zinc-500 hover:text-gold transition-colors text-sm">Nova Coleção</a></li>
              <li><a href="#mais-vendidas" className="text-zinc-500 hover:text-gold transition-colors text-sm">Mais Vendidas</a></li>
              <li><a href="#depoimentos" className="text-zinc-500 hover:text-gold transition-colors text-sm">Depoimentos</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold uppercase tracking-widest text-xs font-bold mb-6">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-zinc-500 text-sm">
                <MapPin className="w-4 h-4 text-gold" /> Luanda, Angola
              </li>
              <li className="flex items-center gap-3 text-zinc-500 text-sm">
                <Phone className="w-4 h-4 text-gold" /> +{whatsapp}
              </li>
              <li className="flex items-center gap-3 text-zinc-500 text-sm">
                <Mail className="w-4 h-4 text-gold" /> contato@jmluxury.ao
              </li>
              <li className="flex items-center gap-3 text-zinc-500 text-sm">
                <Instagram className="w-4 h-4 text-gold" /> {instagram}
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-12"></div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-600 text-[10px] uppercase tracking-widest">
            © {new Date().getFullYear()} {BRAND_NAME}. Todos os direitos reservados.
          </p>
          
          <div className="flex items-center gap-8">
            <button 
              onClick={onAdminClick}
              className="text-zinc-700 hover:text-gold text-[10px] uppercase tracking-widest transition-colors flex items-center gap-2"
            >
              <Lock size={10} /> Área Restrita
            </button>
            <button 
              onClick={scrollToTop}
              className="group flex items-center gap-2 text-gold text-[10px] uppercase tracking-widest font-bold"
            >
              Voltar ao topo <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
