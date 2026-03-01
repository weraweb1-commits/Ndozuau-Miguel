import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageCircle, ChevronLeft, ChevronRight, MapPin, ShieldCheck, Truck, Star, User, Send, Share2, Check } from 'lucide-react';
import { Product, Settings, Review } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface ProductDetailProps {
  product: Product | null;
  settings: Settings | null;
  onClose: () => void;
}

export default function ProductDetail({ product, settings, onClose }: ProductDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [reviews, setReviews] = React.useState<Review[]>([]);
  const [newReview, setNewReview] = React.useState({ userName: '', rating: 5, comment: '' });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (product) {
      fetch(`/api/reviews/${product.id}`)
        .then(res => res.json())
        .then(data => setReviews(data));
    }
  }, [product]);

  if (!product) return null;

  const allImages = [product.image, ...product.additionalImages];

  const handleWhatsApp = () => {
    const whatsapp = settings?.whatsapp || WHATSAPP_NUMBER;
    const message = encodeURIComponent(`Olá, gostaria de encomendar a bolsa ${product.name} da JM LUXURY.`);
    window.open(`https://wa.me/${whatsapp}?text=${message}`, '_blank');
  };

  const handleShare = () => {
    const url = `${window.location.origin}/product/${product.id}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.userName || !newReview.comment) return;
    
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          ...newReview
        })
      });
      
      if (response.ok) {
        const res = await fetch(`/api/reviews/${product.id}`);
        const data = await res.json();
        setReviews(data);
        setNewReview({ userName: '', rating: 5, comment: '' });
      }
    } catch (error) {
      console.error('Error submitting review:', error);
    } finally {
      setIsSubmitting(false);
    }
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

            <button 
              onClick={handleShare}
              className="absolute top-6 right-20 z-20 p-2 bg-luxury-black/50 rounded-full text-white hover:text-gold transition-colors flex items-center gap-2 px-4"
            >
              {copied ? (
                <>
                  <Check size={18} className="text-emerald-500" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Copiado</span>
                </>
              ) : (
                <>
                  <Share2 size={18} />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Partilhar</span>
                </>
              )}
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

              {/* Reviews Section */}
              <div className="mt-16 border-t border-white/10 pt-12">
                <h3 className="text-2xl font-serif mb-8 flex items-center gap-3">
                  Avaliações <span className="text-sm font-sans text-gold">({reviews.length})</span>
                </h3>

                {/* Review Form */}
                <form onSubmit={handleSubmitReview} className="bg-black/30 p-6 rounded-2xl mb-12 border border-white/5">
                  <h4 className="text-xs uppercase tracking-widest text-gold mb-6 font-bold">Deixe sua avaliação</h4>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-zinc-500 ml-1">Seu Nome</label>
                        <input 
                          required
                          className="w-full bg-luxury-black border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-gold outline-none"
                          value={newReview.userName}
                          onChange={(e) => setNewReview({ ...newReview, userName: e.target.value })}
                          placeholder="Ex: Maria Silva"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-zinc-500 ml-1">Classificação</label>
                        <div className="flex gap-2 py-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setNewReview({ ...newReview, rating: star })}
                              className={`transition-colors ${star <= newReview.rating ? 'text-gold' : 'text-zinc-700'}`}
                            >
                              <Star size={20} fill={star <= newReview.rating ? 'currentColor' : 'none'} />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-zinc-500 ml-1">Comentário</label>
                      <textarea 
                        required
                        className="w-full bg-luxury-black border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-gold outline-none resize-none"
                        rows={3}
                        value={newReview.comment}
                        onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                        placeholder="O que achou deste produto?"
                      />
                    </div>
                    <button
                      disabled={isSubmitting}
                      type="submit"
                      className="w-full py-3 bg-zinc-800 text-white rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-zinc-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isSubmitting ? 'Enviando...' : <><Send size={14} /> Publicar Avaliação</>}
                    </button>
                  </div>
                </form>

                {/* Reviews List */}
                <div className="space-y-8">
                  {reviews.length === 0 ? (
                    <p className="text-zinc-500 text-sm italic text-center py-8">Ainda não há avaliações para este produto. Seja o primeiro a avaliar!</p>
                  ) : (
                    reviews.map((review) => (
                      <div key={review.id} className="border-b border-white/5 pb-8 last:border-0">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold border border-gold/20">
                              <User size={18} />
                            </div>
                            <div>
                              <h5 className="font-bold text-sm">{review.userName}</h5>
                              <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star 
                                    key={star} 
                                    size={10} 
                                    className={star <= review.rating ? 'text-gold' : 'text-zinc-700'} 
                                    fill={star <= review.rating ? 'currentColor' : 'none'}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                          <span className="text-[10px] text-zinc-600 uppercase tracking-widest">
                            {new Date(review.date).toLocaleDateString('pt-AO')}
                          </span>
                        </div>
                        <p className="text-zinc-400 text-sm leading-relaxed">
                          {review.comment}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
