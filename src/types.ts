export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  additionalImages: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  comment: string;
  rating: number;
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
  date: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Message {
  id: string;
  name: string;
  whatsapp: string;
  message: string;
  date: string;
}

export interface Settings {
  whatsapp: string;
  instagram: string;
  hero_title: string;
  hero_subtitle: string;
  logo_url: string;
}
