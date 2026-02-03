import { LucideIcon } from 'lucide-react';

export interface Stat {
  id: number;
  value: string;
  label: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
}

export interface NavItem {
  label: string;
  href: string;
}
