import { Product, Testimonial } from './types';

export const BRAND_NAME = "JM LUXURY";
export const WHATSAPP_NUMBER = "244900000000"; // Placeholder for Angola number
export const INSTAGRAM_HANDLE = "@jmluxury_ao";

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Aura Gold Clutch",
    price: 85000,
    description: "Uma clutch sofisticada com acabamento em couro premium e detalhes em ouro 18k. Perfeita para eventos de gala.",
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fd113f0d?auto=format&fit=crop&q=80&w=800",
    additionalImages: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&q=80&w=800"
    ],
    isNew: true,
    category: "Clutches"
  },
  {
    id: "2",
    name: "Midnight Elegance Tote",
    price: 120000,
    description: "Espaçosa e imponente. A Midnight Elegance é a escolha da mulher moderna que não abre mão da praticidade com luxo.",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800",
    additionalImages: [
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=800"
    ],
    isBestSeller: true,
    category: "Totes"
  },
  {
    id: "3",
    name: "Royal Velvet Shoulder",
    price: 95000,
    description: "Toque aveludado com corrente dourada. Uma peça que exala nobreza e presença em qualquer ambiente.",
    image: "https://images.unsplash.com/photo-1590739225287-bd2ba5193952?auto=format&fit=crop&q=80&w=800",
    additionalImages: [],
    isNew: true,
    category: "Shoulder Bags"
  },
  {
    id: "4",
    name: "Diamond Quilted Crossbody",
    price: 78000,
    description: "O clássico matelassê reinventado. Versátil, elegante e indispensável no closet de luxo.",
    image: "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&q=80&w=800",
    additionalImages: [],
    isBestSeller: true,
    category: "Crossbody"
  },
  {
    id: "5",
    name: "Sahara Python Edition",
    price: 150000,
    description: "Exclusividade em textura. Edição limitada inspirada nas cores do deserto com fecho magnético dourado.",
    image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=800",
    additionalImages: [],
    isNew: true,
    category: "Handbags"
  },
  {
    id: "6",
    name: "Ivory Pearl Satchel",
    price: 110000,
    description: "A pureza do marfim com o brilho das pérolas. Uma joia em forma de bolsa para momentos inesquecíveis.",
    image: "https://images.unsplash.com/photo-1605733513597-a8f8d410fe3c?auto=format&fit=crop&q=80&w=800",
    additionalImages: [],
    category: "Satchels"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Ana Paula",
    comment: "A qualidade da bolsa superou minhas expectativas. O atendimento via WhatsApp foi impecável e a entrega em Luanda foi rápida.",
    rating: 5,
    date: "2024-01-15T10:00:00Z"
  },
  {
    id: "2",
    name: "Carla Mendes",
    comment: "JM LUXURY é sinônimo de sofisticação. Minha Aura Gold Clutch é o centro das atenções em todos os eventos.",
    rating: 5,
    date: "2024-02-01T14:30:00Z"
  },
  {
    id: "3",
    name: "Isabel Santos",
    comment: "Peças exclusivas que não encontro em nenhum outro lugar em Angola. Vale cada Kwanza investido.",
    rating: 5,
    date: "2024-02-10T09:15:00Z"
  }
];
