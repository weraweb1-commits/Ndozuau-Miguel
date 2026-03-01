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
}

export interface Message {
  id: string;
  name: string;
  email: string;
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
