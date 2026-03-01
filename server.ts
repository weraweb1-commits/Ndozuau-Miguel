import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("jmluxury.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    description TEXT,
    image TEXT,
    additionalImages TEXT,
    isNew INTEGER DEFAULT 0,
    isBestSeller INTEGER DEFAULT 0,
    category TEXT
  );

  CREATE TABLE IF NOT EXISTS testimonials (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    comment TEXT NOT NULL,
    rating INTEGER NOT NULL,
    mediaUrl TEXT,
    mediaType TEXT,
    date TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id TEXT PRIMARY KEY,
    productId TEXT NOT NULL,
    userName TEXT NOT NULL,
    rating INTEGER NOT NULL,
    comment TEXT NOT NULL,
    date TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    message TEXT NOT NULL,
    date TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );
`);

try {
  db.exec("ALTER TABLE messages RENAME COLUMN email TO whatsapp;");
} catch (e) {}

// Migrations for testimonials
try {
  db.exec("ALTER TABLE testimonials ADD COLUMN mediaUrl TEXT;");
} catch (e) {}
try {
  db.exec("ALTER TABLE testimonials ADD COLUMN mediaType TEXT;");
} catch (e) {}
try {
  db.exec("ALTER TABLE testimonials ADD COLUMN date TEXT;");
} catch (e) {}

// Migrations for reviews
try {
  db.exec("ALTER TABLE reviews ADD COLUMN date TEXT;");
} catch (e) {}

// Initial data if empty
const productCount = db.prepare("SELECT COUNT(*) as count FROM products").get() as { count: number };
if (productCount.count === 0) {
  const initialProducts = [
    {
      id: "1",
      name: "Aura Gold Clutch",
      price: 85000,
      description: "Uma clutch sofisticada com acabamento em couro premium e detalhes em ouro 18k. Perfeita para eventos de gala.",
      image: "https://images.unsplash.com/photo-1566150905458-1bf1fd113f0d?auto=format&fit=crop&q=80&w=800",
      additionalImages: JSON.stringify([
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&q=80&w=800"
      ]),
      isNew: 1,
      isBestSeller: 0,
      category: "Clutches"
    },
    {
      id: "2",
      name: "Midnight Elegance Tote",
      price: 120000,
      description: "Espaçosa e imponente. A Midnight Elegance é a escolha da mulher moderna que não abre mão da praticidade com luxo.",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800",
      additionalImages: JSON.stringify([
        "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=800"
      ]),
      isNew: 0,
      isBestSeller: 1,
      category: "Totes"
    },
    {
      id: "3",
      name: "Royal Velvet Shoulder",
      price: 95000,
      description: "Toque aveludado com corrente dourada. Uma peça que exala nobreza e presença em qualquer ambiente.",
      image: "https://images.unsplash.com/photo-1590739225287-bd2ba5193952?auto=format&fit=crop&q=80&w=800",
      additionalImages: JSON.stringify([]),
      isNew: 1,
      isBestSeller: 0,
      category: "Shoulder Bags"
    }
  ];

  const insertProduct = db.prepare(`
    INSERT INTO products (id, name, price, description, image, additionalImages, isNew, isBestSeller, category)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  initialProducts.forEach(p => {
    insertProduct.run(p.id, p.name, p.price, p.description, p.image, p.additionalImages, p.isNew, p.isBestSeller, p.category);
  });
}

const testimonialCount = db.prepare("SELECT COUNT(*) as count FROM testimonials").get() as { count: number };
if (testimonialCount.count === 0) {
  const initialTestimonials = [
    { 
      id: "1", 
      name: "Ana Paula", 
      comment: "A qualidade da bolsa superou minhas expectativas. O atendimento via WhatsApp foi impecável e a entrega em Luanda foi rápida.", 
      rating: 5,
      mediaUrl: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800",
      mediaType: "image",
      date: new Date().toISOString()
    },
    { 
      id: "2", 
      name: "Carla Mendes", 
      comment: "JM LUXURY é sinônimo de sofisticação. Minha Aura Gold Clutch é o centro das atenções em todos os eventos.", 
      rating: 5,
      mediaUrl: null,
      mediaType: null,
      date: new Date().toISOString()
    },
    { 
      id: "3", 
      name: "Isabel Santos", 
      comment: "Peças exclusivas que não encontro em nenhum outro lugar em Angola. Vale cada Kwanza investido.", 
      rating: 5,
      mediaUrl: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&q=80&w=800",
      mediaType: "image",
      date: new Date().toISOString()
    }
  ];

  const insertTestimonial = db.prepare(`
    INSERT INTO testimonials (id, name, comment, rating, mediaUrl, mediaType, date)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  initialTestimonials.forEach(t => {
    insertTestimonial.run(t.id, t.name, t.comment, t.rating, t.mediaUrl, t.mediaType, t.date);
  });
}

const settingsCount = db.prepare("SELECT COUNT(*) as count FROM settings").get() as { count: number };
if (settingsCount.count === 0) {
  const initialSettings = [
    { key: "whatsapp", value: "244900000000" },
    { key: "instagram", value: "@jmluxury_ao" },
    { key: "hero_title", value: "JM LUXURY – Elegância que define presença." },
    { key: "hero_subtitle", value: "Exclusividade & Sofisticação" },
    { key: "logo_url", value: "https://i.imgur.com/vH9vYvY.png" }
  ];

  const insertSetting = db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)");
  initialSettings.forEach(s => insertSetting.run(s.key, s.value));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // API Routes
  app.post("/api/upload", (req, res) => {
    const { image } = req.body;
    // In a real app, we'd save to disk or S3. 
    // For this demo, we'll return the base64 or a mock URL.
    // But since we want "upload from device", we'll just return the base64 data to be stored in DB.
    res.json({ url: image });
  });
  app.get("/api/products", (req, res) => {
    const products = db.prepare("SELECT * FROM products").all();
    res.json(products.map((p: any) => ({
      ...p,
      additionalImages: JSON.parse(p.additionalImages || "[]"),
      isNew: !!p.isNew,
      isBestSeller: !!p.isBestSeller
    })));
  });

  app.post("/api/products", (req, res) => {
    const { id, name, price, description, image, additionalImages, isNew, isBestSeller, category } = req.body;
    db.prepare(`
      INSERT OR REPLACE INTO products (id, name, price, description, image, additionalImages, isNew, isBestSeller, category)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(id, name, price, description, image, JSON.stringify(additionalImages), isNew ? 1 : 0, isBestSeller ? 1 : 0, category);
    res.json({ success: true });
  });

  app.delete("/api/products/:id", (req, res) => {
    db.prepare("DELETE FROM products WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  app.get("/api/testimonials", (req, res) => {
    const testimonials = db.prepare("SELECT * FROM testimonials ORDER BY date DESC").all();
    res.json(testimonials);
  });

  app.post("/api/testimonials", (req, res) => {
    const { id, name, comment, rating, mediaUrl, mediaType } = req.body;
    const date = new Date().toISOString();
    db.prepare(`
      INSERT OR REPLACE INTO testimonials (id, name, comment, rating, mediaUrl, mediaType, date)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(id, name, comment, rating, mediaUrl, mediaType, date);
    res.json({ success: true });
  });

  app.delete("/api/testimonials/:id", (req, res) => {
    db.prepare("DELETE FROM testimonials WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  app.get("/api/reviews", (req, res) => {
    const reviews = db.prepare("SELECT * FROM reviews ORDER BY date DESC").all();
    res.json(reviews);
  });

  app.get("/api/reviews/:productId", (req, res) => {
    const reviews = db.prepare("SELECT * FROM reviews WHERE productId = ? ORDER BY date DESC").all(req.params.productId);
    res.json(reviews);
  });

  app.post("/api/reviews", (req, res) => {
    const { productId, userName, rating, comment } = req.body;
    const id = Math.random().toString(36).substring(2, 9);
    const date = new Date().toISOString();
    db.prepare(`
      INSERT INTO reviews (id, productId, userName, rating, comment, date)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(id, productId, userName, rating, comment, date);
    res.json({ success: true });
  });

  app.delete("/api/reviews/:id", (req, res) => {
    db.prepare("DELETE FROM reviews WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  app.get("/api/messages", (req, res) => {
    const messages = db.prepare("SELECT * FROM messages ORDER BY date DESC").all();
    res.json(messages);
  });

  app.post("/api/messages", (req, res) => {
    const { name, whatsapp, message } = req.body;
    const id = Math.random().toString(36).substring(2, 9);
    const date = new Date().toISOString();
    db.prepare(`
      INSERT INTO messages (id, name, whatsapp, message, date)
      VALUES (?, ?, ?, ?, ?)
    `).run(id, name, whatsapp, message, date);
    res.json({ success: true });
  });

  app.get("/api/settings", (req, res) => {
    const settings = db.prepare("SELECT * FROM settings").all();
    const settingsObj = settings.reduce((acc: any, s: any) => {
      acc[s.key] = s.value;
      return acc;
    }, {});
    res.json(settingsObj);
  });

  app.post("/api/settings", (req, res) => {
    const { key, value } = req.body;
    db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)").run(key, value);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
