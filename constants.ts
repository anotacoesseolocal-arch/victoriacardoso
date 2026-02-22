import { LucideIcon } from 'lucide-react';

export interface Service {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  promise: string;
  forWho: string[];
  notForWho: string[];
  benefits: string[];
  howItWorks: string[];
  duration: string;
  sessions: string;
  care: string[];
  contraindications: string[];
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}
