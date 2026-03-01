import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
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
  Star
} from 'lucide-react';
import { Product, Message, Settings } from '../types';

export default function Admin() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'settings' | 'messages'>('dashboard');
  const [products, setProducts] = useState<Product[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [settings, setSettings] = useState<Settings>({
    whatsapp: '',
    instagram: '',
    hero_title: '',
    hero_subtitle: '',
    logo_url: ''
  });
  const [uploading, setUploading] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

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
      const [prodRes, msgRes, setRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/messages'),
        fetch('/api/settings')
      ]);
      
      const [prodData, msgData, setData] = await Promise.all([
        prodRes.json(),
        msgRes.json(),
        setRes.json()
      ]);

      setProducts(prodData);
      setMessages(msgData);
      setSettings(setData);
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

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este produto?')) return;
    try {
      await fetch(`/api/products/${id}`, { method: 'DELETE' });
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

  if (loading) {
    return (
      <div className="min-h-screen bg-luxury-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-black text-white flex">
      {/* Sidebar */}
      <aside className="w-64 bg-zinc-900 border-r border-white/10 flex flex-col">
        <div className="p-8 border-b border-white/10">
          <h1 className="text-xl font-serif font-bold gold-text-gradient tracking-widest">JM ADMIN</h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-gold text-luxury-black font-bold' : 'hover:bg-white/5 text-zinc-400'}`}
          >
            <LayoutDashboard size={20} /> Painel
          </button>
          <button 
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'products' ? 'bg-gold text-luxury-black font-bold' : 'hover:bg-white/5 text-zinc-400'}`}
          >
            <Package size={20} /> Produtos
          </button>
          <button 
            onClick={() => setActiveTab('messages')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'messages' ? 'bg-gold text-luxury-black font-bold' : 'hover:bg-white/5 text-zinc-400'}`}
          >
            <MessageSquare size={20} /> Mensagens
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'settings' ? 'bg-gold text-luxury-black font-bold' : 'hover:bg-white/5 text-zinc-400'}`}
          >
            <SettingsIcon size={20} /> Configurações
          </button>
        </nav>

        <div className="p-4 border-t border-white/10">
          <button 
            onClick={() => window.location.href = '/'}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-all"
          >
            <LogOut size={20} /> Sair
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto max-h-screen">
        <header className="mb-10 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-serif capitalize">{activeTab}</h2>
            <p className="text-zinc-500 text-sm">Gerencie sua loja de luxo com facilidade.</p>
          </div>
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
              className="bg-gold text-luxury-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gold-light transition-all"
            >
              <Plus size={20} /> Novo Produto
            </button>
          )}
        </header>

        <div className="space-y-8">
          {activeTab === 'dashboard' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-zinc-900 p-8 rounded-3xl border border-white/5">
                <Package className="text-gold mb-4" size={32} />
                <h3 className="text-zinc-500 text-sm uppercase tracking-widest mb-1">Total Produtos</h3>
                <p className="text-4xl font-serif">{products.length}</p>
              </div>
              <div className="bg-zinc-900 p-8 rounded-3xl border border-white/5">
                <MessageSquare className="text-gold mb-4" size={32} />
                <h3 className="text-zinc-500 text-sm uppercase tracking-widest mb-1">Mensagens</h3>
                <p className="text-4xl font-serif">{messages.length}</p>
              </div>
              <div className="bg-zinc-900 p-8 rounded-3xl border border-white/5">
                <Star className="text-gold mb-4" size={32} />
                <h3 className="text-zinc-500 text-sm uppercase tracking-widest mb-1">Best Sellers</h3>
                <p className="text-4xl font-serif">{products.filter(p => p.isBestSeller).length}</p>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="grid grid-cols-1 gap-6">
              {products.map(product => (
                <div key={product.id} className="bg-zinc-900 p-6 rounded-2xl border border-white/5 flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-32 h-32 rounded-xl overflow-hidden bg-black relative group">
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
                      onClick={() => handleSaveProduct(product)}
                      className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl hover:bg-emerald-500 hover:text-white transition-all"
                    >
                      <Save size={18} />
                    </button>
                    <button 
                      onClick={() => handleDeleteProduct(product.id)}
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
            <div className="space-y-4">
              {messages.map(msg => (
                <div key={msg.id} className="bg-zinc-900 p-6 rounded-2xl border border-white/5">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-lg">{msg.name}</h4>
                      <p className="text-gold text-xs">{msg.email}</p>
                    </div>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest">
                      {new Date(msg.date).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-zinc-400 text-sm leading-relaxed bg-black/30 p-4 rounded-xl italic">
                    "{msg.message}"
                  </p>
                </div>
              ))}
              {messages.length === 0 && (
                <div className="text-center py-20 text-zinc-500">Nenhuma mensagem recebida ainda.</div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-2xl space-y-8 bg-zinc-900 p-10 rounded-3xl border border-white/5">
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
    </div>
  );
}
