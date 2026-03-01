import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Package, 
  Settings as SettingsIcon, 
  MessageSquare, 
  Plus, 
  Trash2, 
  Save, 
  LogOut,
  Image as ImageIcon,
  DollarSign,
  Tag,
  Star,
  Calendar,
  Filter,
  AlertTriangle,
  X,
  Phone,
  Video,
  Play,
  Menu,
  Share2,
  Check
} from 'lucide-react';
import { Product, Message, Settings, Testimonial, Review } from '../types';

export default function Admin() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'settings' | 'messages' | 'testimonials' | 'reviews'>('dashboard');
  const [products, setProducts] = useState<Product[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [allReviews, setAllReviews] = useState<Review[]>([]);
  const [settings, setSettings] = useState<Settings>({
    whatsapp: '',
    instagram: '',
    hero_title: '',
    hero_subtitle: '',
    logo_url: ''
  });
  const [uploading, setUploading] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [messageFilter, setMessageFilter] = useState<'all' | 'day' | 'week' | 'month' | 'custom'>('all');
  const [customDateRange, setCustomDateRange] = useState<{ start: string; end: string }>({ start: '', end: '' });
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [testimonialToDelete, setTestimonialToDelete] = useState<Testimonial | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    // Simple session check
    if (localStorage.getItem('jmluxury_admin') !== 'true') {
      navigate('/');
      return;
    }
    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('jmluxury_admin');
    navigate('/');
  };

  const filteredMessages = messages.filter(msg => {
    const msgDate = new Date(msg.date);
    const now = new Date();
    
    if (messageFilter === 'day') {
      const yesterday = new Date(now);
      yesterday.setDate(now.getDate() - 1);
      return msgDate >= yesterday;
    }
    if (messageFilter === 'week') {
      const lastWeek = new Date(now);
      lastWeek.setDate(now.getDate() - 7);
      return msgDate >= lastWeek;
    }
    if (messageFilter === 'month') {
      const lastMonth = new Date(now);
      lastMonth.setMonth(now.getMonth() - 1);
      return msgDate >= lastMonth;
    }
    if (messageFilter === 'custom') {
      if (!customDateRange.start || !customDateRange.end) return true;
      const start = new Date(customDateRange.start);
      const end = new Date(customDateRange.end);
      end.setHours(23, 59, 59, 999);
      return msgDate >= start && msgDate <= end;
    }
    return true;
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void, id?: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (id) setUploading(id);
    else setUploading('logo');

    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const response = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: reader.result }),
        });
        const data = await response.json();
        callback(data.url);
      } catch (error) {
        alert('Erro ao carregar imagem');
      } finally {
        setUploading(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [prodRes, msgRes, setRes, testRes, revRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/messages'),
        fetch('/api/settings'),
        fetch('/api/testimonials'),
        fetch('/api/reviews')
      ]);
      
      const [prodData, msgData, setData, testData, revData] = await Promise.all([
        prodRes.json(),
        msgRes.json(),
        setRes.json(),
        testRes.json(),
        revRes.json()
      ]);

      setProducts(prodData);
      setMessages(msgData);
      setSettings(setData);
      setTestimonials(testData);
      setAllReviews(revData);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProduct = async (product: Product) => {
    try {
      await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
      });
      fetchData();
    } catch (error) {
      alert('Erro ao salvar produto');
    }
  };

  const handleDeleteProduct = (product: Product) => {
    setProductToDelete(product);
  };

  const handleSaveTestimonial = async (testimonial: Testimonial) => {
    try {
      await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testimonial)
      });
      fetchData();
    } catch (error) {
      alert('Erro ao salvar testemunho');
    }
  };

  const handleDeleteTestimonial = (testimonial: Testimonial) => {
    setTestimonialToDelete(testimonial);
  };

  const confirmDeleteTestimonial = async () => {
    if (!testimonialToDelete) return;
    try {
      await fetch(`/api/testimonials/${testimonialToDelete.id}`, { method: 'DELETE' });
      setTestimonialToDelete(null);
      fetchData();
    } catch (error) {
      alert('Erro ao excluir testemunho');
    }
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;
    try {
      await fetch(`/api/products/${productToDelete.id}`, { method: 'DELETE' });
      setProductToDelete(null);
      fetchData();
    } catch (error) {
      alert('Erro ao excluir produto');
    }
  };

  const handleUpdateSetting = async (key: string, value: string) => {
    try {
      await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value }),
      });
      setSettings({ ...settings, [key]: value });
    } catch (error) {
      alert('Erro ao salvar configuração');
    }
  };

  const handleCopyProductLink = (id: string) => {
    const url = `${window.location.origin}/product/${id}`;
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-luxury-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-black text-white flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <div className="lg:hidden bg-zinc-900 border-b border-white/10 p-4 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-lg font-serif font-bold gold-text-gradient tracking-widest">JM ADMIN</h1>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gold">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-zinc-900 border-r border-white/10 flex flex-col transform transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-8 border-b border-white/10 hidden lg:block">
          <h1 className="text-xl font-serif font-bold gold-text-gradient tracking-widest">JM ADMIN</h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => { setActiveTab('dashboard'); setIsMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-gold text-luxury-black font-bold' : 'hover:bg-white/5 text-zinc-400'}`}
          >
            <LayoutDashboard size={20} /> Painel
          </button>
          <button 
            onClick={() => { setActiveTab('products'); setIsMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'products' ? 'bg-gold text-luxury-black font-bold' : 'hover:bg-white/5 text-zinc-400'}`}
          >
            <Package size={20} /> Produtos
          </button>
          <button 
            onClick={() => { setActiveTab('messages'); setIsMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'messages' ? 'bg-gold text-luxury-black font-bold' : 'hover:bg-white/5 text-zinc-400'}`}
          >
            <MessageSquare size={20} /> Mensagens
          </button>
          <button 
            onClick={() => { setActiveTab('testimonials'); setIsMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'testimonials' ? 'bg-gold text-luxury-black font-bold' : 'hover:bg-white/5 text-zinc-400'}`}
          >
            <Star size={20} /> Testemunhos
          </button>
          <button 
            onClick={() => { setActiveTab('reviews'); setIsMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'reviews' ? 'bg-gold text-luxury-black font-bold' : 'hover:bg-white/5 text-zinc-400'}`}
          >
            <MessageSquare size={20} /> Avaliações
          </button>
          <button 
            onClick={() => { setActiveTab('settings'); setIsMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'settings' ? 'bg-gold text-luxury-black font-bold' : 'hover:bg-white/5 text-zinc-400'}`}
          >
            <SettingsIcon size={20} /> Configurações
          </button>
        </nav>

        <div className="p-4 border-t border-white/10">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-all"
          >
            <LogOut size={20} /> Sair
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-30 lg:hidden" 
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 lg:p-10 overflow-y-auto max-h-screen">
        <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="text-3xl font-serif capitalize">{activeTab}</h2>
            <p className="text-zinc-500 text-sm">Gerencie sua loja de luxo com facilidade.</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            <button 
              onClick={() => navigate('/')}
              className="w-full sm:w-auto text-zinc-500 hover:text-gold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2 py-2"
            >
              Ver Loja
            </button>
            {activeTab === 'products' && (
              <button 
                onClick={() => handleSaveProduct({
                  id: Math.random().toString(36).substring(2, 9),
                  name: 'Novo Produto',
                  price: 0,
                  description: '',
                  image: '',
                  additionalImages: [],
                  category: 'Geral'
                })}
                className="w-full sm:w-auto bg-gold text-luxury-black px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gold-light transition-all"
              >
                <Plus size={20} /> Novo Produto
              </button>
            )}
            {activeTab === 'testimonials' && (
              <button 
                onClick={() => handleSaveTestimonial({
                  id: Math.random().toString(36).substring(2, 9),
                  name: 'Nova Cliente',
                  comment: '',
                  rating: 5,
                  date: new Date().toISOString()
                })}
                className="w-full sm:w-auto bg-gold text-luxury-black px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gold-light transition-all"
              >
                <Plus size={20} /> Novo Testemunho
              </button>
            )}
          </div>
        </header>

        <div className="space-y-8">
          {activeTab === 'dashboard' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
              <div className="bg-zinc-900 p-6 lg:p-8 rounded-3xl border border-white/5">
                <Package className="text-gold mb-4" size={28} />
                <h3 className="text-zinc-500 text-[10px] lg:text-sm uppercase tracking-widest mb-1">Total Produtos</h3>
                <p className="text-3xl lg:text-4xl font-serif">{products.length}</p>
              </div>
              <div className="bg-zinc-900 p-6 lg:p-8 rounded-3xl border border-white/5">
                <MessageSquare className="text-gold mb-4" size={28} />
                <h3 className="text-zinc-500 text-[10px] lg:text-sm uppercase tracking-widest mb-1">Mensagens</h3>
                <p className="text-3xl lg:text-4xl font-serif">{messages.length}</p>
              </div>
              <div className="bg-zinc-900 p-6 lg:p-8 rounded-3xl border border-white/5">
                <Star className="text-gold mb-4" size={28} />
                <h3 className="text-zinc-500 text-[10px] lg:text-sm uppercase tracking-widest mb-1">Best Sellers</h3>
                <p className="text-3xl lg:text-4xl font-serif">{products.filter(p => p.isBestSeller).length}</p>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="grid grid-cols-1 gap-6">
              {products.map(product => (
                <div key={product.id} className="bg-zinc-900 p-6 rounded-2xl border border-white/5 flex flex-col md:flex-row gap-6">
                  <div className="w-32 h-32 mx-auto md:mx-0 rounded-xl overflow-hidden bg-black relative group flex-shrink-0">
                    <img src={product.image || 'https://via.placeholder.com/150'} className="w-full h-full object-cover" />
                    <label className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, (url) => {
                          const newProds = products.map(p => p.id === product.id ? { ...p, image: url } : p);
                          setProducts(newProds);
                        }, product.id)}
                      />
                      {uploading === product.id ? (
                        <div className="w-5 h-5 border-2 border-gold border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <ImageIcon className="text-white" size={20} />
                      )}
                    </label>
                  </div>
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase text-zinc-500">Nome</label>
                      <input 
                        className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-sm"
                        value={product.name}
                        onChange={(e) => {
                          const newProds = products.map(p => p.id === product.id ? { ...p, name: e.target.value } : p);
                          setProducts(newProds);
                        }}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase text-zinc-500">Preço (AOA)</label>
                      <input 
                        type="number"
                        className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-sm"
                        value={product.price}
                        onChange={(e) => {
                          const newProds = products.map(p => p.id === product.id ? { ...p, price: Number(e.target.value) } : p);
                          setProducts(newProds);
                        }}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase text-zinc-500">Imagem URL</label>
                      <input 
                        className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-sm"
                        value={product.image}
                        onChange={(e) => {
                          const newProds = products.map(p => p.id === product.id ? { ...p, image: e.target.value } : p);
                          setProducts(newProds);
                        }}
                      />
                    </div>
                    <div className="flex items-center gap-4 pt-4">
                      <label className="flex items-center gap-2 text-xs cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={product.isNew} 
                          onChange={(e) => {
                            const newProds = products.map(p => p.id === product.id ? { ...p, isNew: e.target.checked } : p);
                            setProducts(newProds);
                          }}
                        /> Novo
                      </label>
                      <label className="flex items-center gap-2 text-xs cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={product.isBestSeller} 
                          onChange={(e) => {
                            const newProds = products.map(p => p.id === product.id ? { ...p, isBestSeller: e.target.checked } : p);
                            setProducts(newProds);
                          }}
                        /> Best Seller
                      </label>
                    </div>
                  </div>
                  <div className="flex flex-row md:flex-col justify-center gap-2">
                    <button 
                      onClick={() => handleCopyProductLink(product.id)}
                      className="p-3 bg-gold/10 text-gold rounded-xl hover:bg-gold hover:text-luxury-black transition-all"
                      title="Copiar Link de Partilha"
                    >
                      {copiedId === product.id ? <Check size={18} className="text-emerald-500" /> : <Share2 size={18} />}
                    </button>
                    <button 
                      onClick={() => handleSaveProduct(product)}
                      className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl hover:bg-emerald-500 hover:text-white transition-all"
                    >
                      <Save size={18} />
                    </button>
                    <button 
                      onClick={() => handleDeleteProduct(product)}
                      className="p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="space-y-6">
              <div className="bg-zinc-900 p-4 lg:p-6 rounded-2xl border border-white/5 flex flex-col lg:flex-row items-start lg:items-center gap-6">
                <div className="flex items-center gap-3">
                  <Filter size={16} className="text-gold" />
                  <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold whitespace-nowrap">Filtrar por:</span>
                </div>
                
                <div className="flex bg-black p-1 rounded-xl border border-white/10 w-full lg:w-auto overflow-x-auto no-scrollbar">
                  {[
                    { id: 'all', label: 'Tudo' },
                    { id: 'day', label: 'Últimas 24h' },
                    { id: 'week', label: 'Última Semana' },
                    { id: 'month', label: 'Último Mês' },
                    { id: 'custom', label: 'Personalizado' }
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setMessageFilter(f.id as any)}
                      className={`px-4 py-2 rounded-lg text-[10px] uppercase tracking-widest font-bold transition-all whitespace-nowrap ${
                        messageFilter === f.id ? 'bg-gold text-luxury-black' : 'text-zinc-500 hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                {messageFilter === 'custom' && (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-3"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase text-zinc-600">De:</span>
                      <input 
                        type="date" 
                        className="bg-black border border-white/10 rounded-lg px-3 py-1 text-xs text-zinc-300 outline-none focus:border-gold/50"
                        value={customDateRange.start}
                        onChange={(e) => setCustomDateRange(prev => ({ ...prev, start: e.target.value }))}
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase text-zinc-600">Até:</span>
                      <input 
                        type="date" 
                        className="bg-black border border-white/10 rounded-lg px-3 py-1 text-xs text-zinc-300 outline-none focus:border-gold/50"
                        value={customDateRange.end}
                        onChange={(e) => setCustomDateRange(prev => ({ ...prev, end: e.target.value }))}
                      />
                    </div>
                  </motion.div>
                )}
              </div>

              <div className="space-y-4">
                {filteredMessages.map(msg => (
                  <div key={msg.id} className="bg-zinc-900 p-6 rounded-2xl border border-white/5 hover:border-gold/20 transition-all group">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-bold text-lg group-hover:text-gold transition-colors">{msg.name}</h4>
                        <a 
                          href={`https://wa.me/${msg.whatsapp}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-gold text-xs hover:underline flex items-center gap-1"
                        >
                          <Phone size={10} /> {msg.whatsapp}
                        </a>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-[10px] text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                          <Calendar size={10} />
                          {new Date(msg.date).toLocaleDateString('pt-AO', { day: '2-digit', month: 'long', year: 'numeric' })}
                        </span>
                        <span className="text-[10px] text-zinc-700">
                          {new Date(msg.date).toLocaleTimeString('pt-AO', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed bg-black/30 p-4 rounded-xl italic border border-white/5">
                      "{msg.message}"
                    </p>
                  </div>
                ))}
                {filteredMessages.length === 0 && (
                  <div className="text-center py-20 bg-zinc-900/50 rounded-3xl border border-dashed border-white/10">
                    <MessageSquare size={40} className="mx-auto mb-4 text-zinc-800" />
                    <p className="text-zinc-500 uppercase tracking-widest text-xs">Nenhuma mensagem encontrada para este período.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'testimonials' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((test) => (
                <motion.div 
                  key={test.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden group"
                >
                  <div className="p-8 space-y-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1 space-y-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-widest text-zinc-500">Nome da Cliente</label>
                          <input 
                            className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm"
                            value={test.name}
                            onChange={(e) => {
                              const newTests = testimonials.map(t => t.id === test.id ? { ...t, name: e.target.value } : t);
                              setTestimonials(newTests);
                            }}
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-widest text-zinc-500">Comentário</label>
                          <textarea 
                            className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm resize-none"
                            rows={3}
                            value={test.comment}
                            onChange={(e) => {
                              const newTests = testimonials.map(t => t.id === test.id ? { ...t, comment: e.target.value } : t);
                              setTestimonials(newTests);
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-zinc-500">Classificação</label>
                        <select 
                          className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm"
                          value={test.rating}
                          onChange={(e) => {
                            const newTests = testimonials.map(t => t.id === test.id ? { ...t, rating: parseInt(e.target.value) } : t);
                            setTestimonials(newTests);
                          }}
                        >
                          {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} Estrelas</option>)}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-zinc-500">Tipo de Mídia</label>
                        <select 
                          className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm"
                          value={test.mediaType || ''}
                          onChange={(e) => {
                            const newTests = testimonials.map(t => t.id === test.id ? { ...t, mediaType: e.target.value as any } : t);
                            setTestimonials(newTests);
                          }}
                        >
                          <option value="">Nenhuma</option>
                          <option value="image">Imagem</option>
                          <option value="video">Vídeo</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-zinc-500">URL da Mídia (ou carregue abaixo)</label>
                      <div className="flex gap-2">
                        <input 
                          className="flex-1 bg-black border border-white/10 rounded-xl px-4 py-3 text-sm"
                          value={test.mediaUrl || ''}
                          onChange={(e) => {
                            const newTests = testimonials.map(t => t.id === test.id ? { ...t, mediaUrl: e.target.value } : t);
                            setTestimonials(newTests);
                          }}
                        />
                        <label className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center cursor-pointer hover:bg-zinc-700 transition-colors">
                          <input 
                            type="file" 
                            className="hidden" 
                            accept={test.mediaType === 'video' ? 'video/*' : 'image/*'}
                            onChange={(e) => handleImageUpload(e, (url) => {
                              const newTests = testimonials.map(t => t.id === test.id ? { ...t, mediaUrl: url } : t);
                              setTestimonials(newTests);
                            })}
                          />
                          {test.mediaType === 'video' ? <Video size={18} /> : <ImageIcon size={18} />}
                        </label>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4">
                      <button 
                        onClick={() => handleSaveTestimonial(test)}
                        className="flex-1 bg-gold text-luxury-black py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gold-light transition-all"
                      >
                        <Save size={18} /> Salvar
                      </button>
                      <button 
                        onClick={() => handleDeleteTestimonial(test)}
                        className="p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6">
              {allReviews.length === 0 ? (
                <div className="bg-zinc-900 p-12 rounded-3xl border border-white/5 text-center">
                  <MessageSquare className="mx-auto text-zinc-700 mb-4" size={48} />
                  <p className="text-zinc-500">Nenhuma avaliação recebida ainda.</p>
                </div>
              ) : (
                allReviews.map((review) => {
                  const product = products.find(p => p.id === review.productId);
                  return (
                    <motion.div 
                      key={review.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-zinc-900 border border-white/10 rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-start md:items-center"
                    >
                      <div className="w-16 h-16 rounded-xl bg-black overflow-hidden flex-shrink-0">
                        {product ? (
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-zinc-700">
                            <Package size={24} />
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="font-bold">{review.userName}</h4>
                          <span className="text-[10px] text-zinc-500 uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded">
                            {product?.name || 'Produto Removido'}
                          </span>
                        </div>
                        <div className="flex gap-1 mb-2">
                          {[1, 2, 3, 4, 5].map(n => (
                            <Star 
                              key={n} 
                              size={12} 
                              className={n <= review.rating ? 'text-gold' : 'text-zinc-800'} 
                              fill={n <= review.rating ? 'currentColor' : 'none'} 
                            />
                          ))}
                        </div>
                        <p className="text-zinc-400 text-sm italic">"{review.comment}"</p>
                      </div>

                      <div className="flex flex-col items-end gap-3">
                        <span className="text-[10px] text-zinc-600 uppercase tracking-widest">
                          {new Date(review.date).toLocaleDateString('pt-AO')}
                        </span>
                        <button 
                          onClick={async () => {
                            if (confirm('Excluir esta avaliação?')) {
                              await fetch(`/api/reviews/${review.id}`, { method: 'DELETE' });
                              fetchData();
                            }
                          }}
                          className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>
          )}
          {activeTab === 'settings' && (
            <div className="max-w-2xl space-y-8 bg-zinc-900 p-6 lg:p-10 rounded-3xl border border-white/5">
              <div className="space-y-4">
                <h3 className="text-gold uppercase tracking-widest text-xs font-bold">Contatos</h3>
                <div className="space-y-2">
                  <label className="text-xs text-zinc-500">WhatsApp (Número com DDI)</label>
                  <input 
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3"
                    value={settings.whatsapp}
                    onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                    onBlur={() => handleUpdateSetting('whatsapp', settings.whatsapp)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-zinc-500">Instagram Handle</label>
                  <input 
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3"
                    value={settings.instagram}
                    onChange={(e) => setSettings({ ...settings, instagram: e.target.value })}
                    onBlur={() => handleUpdateSetting('instagram', settings.instagram)}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-gold uppercase tracking-widest text-xs font-bold">Banner Principal</h3>
                <div className="space-y-2">
                  <label className="text-xs text-zinc-500">Título do Banner</label>
                  <input 
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3"
                    value={settings.hero_title}
                    onChange={(e) => setSettings({ ...settings, hero_title: e.target.value })}
                    onBlur={() => handleUpdateSetting('hero_title', settings.hero_title)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-zinc-500">Subtítulo do Banner</label>
                  <input 
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3"
                    value={settings.hero_subtitle}
                    onChange={(e) => setSettings({ ...settings, hero_subtitle: e.target.value })}
                    onBlur={() => handleUpdateSetting('hero_subtitle', settings.hero_subtitle)}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-gold uppercase tracking-widest text-xs font-bold">Logotipo</h3>
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-full border border-white/10 bg-black flex items-center justify-center overflow-hidden relative group">
                    <img src={settings.logo_url || 'https://i.imgur.com/vH9vYvY.png'} className="w-full h-full object-contain" />
                    <label className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, (url) => handleUpdateSetting('logo_url', url))}
                      />
                      {uploading === 'logo' ? (
                        <div className="w-5 h-5 border-2 border-gold border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <ImageIcon className="text-white" size={20} />
                      )}
                    </label>
                  </div>
                  <div className="flex-1 space-y-2">
                    <label className="text-xs text-zinc-500">URL do Logotipo (ou carregue ao lado)</label>
                    <input 
                      className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm"
                      value={settings.logo_url}
                      onChange={(e) => setSettings({ ...settings, logo_url: e.target.value })}
                      onBlur={() => handleUpdateSetting('logo_url', settings.logo_url)}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {productToDelete && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setProductToDelete(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-zinc-900 border border-white/10 p-8 rounded-3xl max-w-md w-full shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-red-500"></div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Confirmar Exclusão</h3>
                  <p className="text-zinc-500 text-sm">Esta ação não pode ser desfeita.</p>
                </div>
              </div>

              <div className="bg-black/30 p-4 rounded-2xl mb-8 border border-white/5">
                <p className="text-zinc-400 text-sm mb-1">Produto a ser removido:</p>
                <p className="text-white font-bold">{productToDelete.name}</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setProductToDelete(null)}
                  className="flex-1 px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold transition-all"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-6 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold transition-all shadow-lg shadow-red-500/20"
                >
                  Excluir
                </button>
              </div>

              <button 
                onClick={() => setProductToDelete(null)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </motion.div>
          </div>
        )}
        {testimonialToDelete && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setTestimonialToDelete(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-zinc-900 border border-white/10 p-8 rounded-3xl max-w-md w-full shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-red-500"></div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Confirmar Exclusão</h3>
                  <p className="text-zinc-500 text-sm">Esta ação não pode ser desfeita.</p>
                </div>
              </div>

              <div className="bg-black/30 p-4 rounded-2xl mb-8 border border-white/5">
                <p className="text-zinc-400 text-sm mb-1">Testemunho a ser removido:</p>
                <p className="text-white font-bold">{testimonialToDelete.name}</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setTestimonialToDelete(null)}
                  className="flex-1 px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold transition-all"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmDeleteTestimonial}
                  className="flex-1 px-6 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold transition-all shadow-lg shadow-red-500/20"
                >
                  Excluir
                </button>
              </div>

              <button 
                onClick={() => setTestimonialToDelete(null)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
