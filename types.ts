import { LucideIcon } from 'lucide-react';

export interface StatItem {
  icon: LucideIcon;
  label: string;
  value: string;
  subtext?: string;
}

export interface RestaurantData {
  name: string;
  tagline: string;
  foundedYear: number;
  rating: number;
  reviewCount: number;
  address: string;
  neighborhood: string;
}