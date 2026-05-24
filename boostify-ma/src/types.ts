export type Page = 'home' | 'services' | 'faq' | 'contact';

export type Platform = 'tiktok' | 'instagram' | 'facebook' | 'youtube';

export interface ServicePackage {
  id: string;
  name: string;
  platform: Platform;
  type: string;
  amount: number;
  price: number;
  deliveryTime: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export interface Review {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  rating: number;
  comment: string;
  service: string;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'safety' | 'delivery' | 'billing';
}
