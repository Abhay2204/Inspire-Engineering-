import { 
  Factory, 
  Wrench, 
  Flame, 
  HardHat, 
  Settings, 
  CalendarClock 
} from 'lucide-react';
import { Service, Stat, Project, NavItem } from './types';

export const COMPANY_NAME = "Inspire Engineering Services";
export const TAGLINE = "Since 2018 - Industry Excellence";
export const LOGO_URL = "https://i.imgur.com/example-logo.png"; // Placeholder, using the one from prompt description conceptually

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const STATS: Stat[] = [
  { id: 1, value: "50+", label: "Projects Completed" },
  { id: 2, value: "17+", label: "Years Experience" },
  { id: 3, value: "0", label: "Safety Incidents" },
  { id: 4, value: "100%", label: "Client Satisfaction" }, // Changed 100+ to 100% for logic, or keep 100+
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Fabrication & Erection",
    description: "High-precision fabrication and on-site erection of industrial structures for sustainable and robust infrastructure.",
    icon: Factory
  },
  {
    id: 2,
    title: "Equipment Installation",
    description: "Trusted installation of heavy and high-capacity equipment for process plants, power systems, and more.",
    icon: Wrench
  },
  {
    id: 3,
    title: "Boiler Maintenance",
    description: "Complete boiler servicing, safety checks, retrofits, and repairs for high-efficiency and low-downtime operations.",
    icon: Flame
  },
  {
    id: 4,
    title: "Civil Works",
    description: "End-to-end civil construction — from reinforced foundations to structural steel and finishing work.",
    icon: HardHat
  },
  {
    id: 5,
    title: "Shutdown Support",
    description: "Strategic planning and skilled manpower for plant shutdowns, overhauls, and quick turnarounds.",
    icon: Settings
  },
  {
    id: 6,
    title: "Annual Maintenance",
    description: "Comprehensive AMC services tailored to reduce breakdowns and maximize operational reliability.",
    icon: CalendarClock
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Conveyor Line Upgrade",
    category: "Maintenance",
    description: "Revamped high-capacity conveyor system with minimal downtime.",
    imageUrl: "https://picsum.photos/id/1076/800/600"
  },
  {
    id: 2,
    title: "Rusty Pipeline Replacement",
    category: "Fabrication",
    description: "Corroded pipelines replaced and re-insulated to ensure smooth operations.",
    imageUrl: "https://picsum.photos/id/1066/800/600"
  },
  {
    id: 3,
    title: "Boiler Repair & Maintenance",
    category: "Boiler Works",
    description: "Overhaul and servicing of industrial boilers for optimal performance.",
    imageUrl: "https://picsum.photos/id/117/800/600"
  },
  {
    id: 4,
    title: "Valve Overhauling",
    category: "Servicing",
    description: "Restored and tested critical valves to ensure leak-proof and safe performance.",
    imageUrl: "https://picsum.photos/id/1026/800/600"
  },
  {
    id: 5,
    title: "New Structures Construction",
    category: "Civil",
    description: "Construction of boilers, cooling towers, offices, and other industrial facilities.",
    imageUrl: "https://picsum.photos/id/164/800/600"
  },
  {
    id: 6,
    title: "Conveyor Frame Painting",
    category: "Finishing",
    description: "Frames treated and painted for long-term durability and corrosion resistance.",
    imageUrl: "https://picsum.photos/id/350/800/600"
  }
];