import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { LayoutDashboard as AdminIcon, Lock } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Admin from './components/Admin';
import LoginModal from './components/LoginModal';
import { Product, Settings } from './types';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAdmin = localStorage.getItem('jmluxury_admin') === 'true';
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

function Store() {
  const navigate = useNavigate();
  const { productId } = useParams();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('jmluxury_admin') === 'true') {
      setIsAdmin(true);
    }
    const fetchData = async () => {
      try {
        const [prodRes, setRes] = await Promise.all([
          fetch('/api/products'),
          fetch('/api/settings')
        ]);
        const [prodData, setData] = await Promise.all([
          prodRes.json(),
          setRes.json()
        ]);
        setProducts(prodData);
        setSettings(setData);

        // Handle direct product link
        if (productId) {
          const product = prodData.find((p: Product) => p.id === productId);
          if (product) {
            setSelectedProduct(product);
          }
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-luxury-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const newCollection = products.filter(p => p.isNew);
  const bestSellers = products.filter(p => p.isBestSeller);

  return (
    <div className="min-h-screen bg-luxury-black">
      <Navbar 
        settings={settings} 
        onAdminClick={() => setIsLoginModalOpen(true)} 
      />
      
      <main>
        <Hero settings={settings} />

        {/* New Collection Section */}
        <section id="colecao" className="py-24 max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-gold uppercase tracking-[0.3em] text-xs mb-4 font-medium"
              >
                Lançamentos Exclusivos
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-6xl font-serif"
              >
                Nova <span className="italic gold-text-gradient">Coleção</span>
              </motion.h2>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-zinc-500 text-sm uppercase tracking-widest border-b border-gold/30 pb-2"
            >
              Curadoria 2024
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {newCollection.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                whatsapp={settings?.whatsapp}
                onClick={(p) => setSelectedProduct(p)} 
              />
            ))}
          </div>
        </section>

        {/* Featured Banner / Quote */}
        <section className="py-32 bg-zinc-900/30 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
             <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-gold)_0%,_transparent_70%)]"></div>
          </div>
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <motion.h3
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-serif italic leading-relaxed"
            >
              "O luxo não é o oposto da pobreza, mas o oposto da vulgaridade."
            </motion.h3>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              className="h-px bg-gold mx-auto mt-8"
            ></motion.div>
          </div>
        </section>

        {/* Best Sellers Section */}
        <section id="mais-vendidas" className="py-24 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold uppercase tracking-[0.3em] text-xs mb-4 font-medium"
            >
              Favoritas das Nossas Clientes
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl font-serif"
            >
              Mais <span className="italic gold-text-gradient">Vendidas</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-12">
            {bestSellers.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                whatsapp={settings?.whatsapp}
                onClick={(p) => setSelectedProduct(p)} 
              />
            ))}
          </div>
        </section>

        <Testimonials />
        <Contact />
      </main>

      <Footer 
        settings={settings} 
        onAdminClick={() => setIsLoginModalOpen(true)} 
      />

      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onLogin={() => {
          setIsAdmin(true);
          localStorage.setItem('jmluxury_admin', 'true');
          navigate('/admin');
        }} 
      />

      <ProductDetail 
        product={selectedProduct} 
        settings={settings}
        onClose={() => {
          setSelectedProduct(null);
          if (productId) navigate('/', { replace: true });
        }} 
      />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Store />} />
        <Route path="/product/:productId" element={<Store />} />
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
