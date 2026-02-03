# Inspire Engineering Services

A modern, animated portfolio website for **Inspire Engineering Services (IES)**, showcasing industrial fabrication, erection, and maintenance solutions with a professional and engaging user experience.

## Overview

This is a single-page application built with React, TypeScript, and Vite, featuring smooth animations powered by Framer Motion. The website presents IES's services, projects, leadership, and company information in a visually stunning and responsive design.

## Features

- **Modern UI/UX**: Clean, professional design with smooth animations and transitions
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Video Background**: Dynamic hero section with background video
- **Interactive Components**: Hover effects, scroll animations, and smooth navigation
- **Type-Safe**: Built with TypeScript for robust code quality
- **Performance Optimized**: Fast loading times with Vite build system

## Tech Stack

- **React 19.2.1** - UI library
- **TypeScript 5.8.2** - Type safety and better developer experience
- **Vite 6.2.0** - Fast build tool and development server
- **Framer Motion 12.23.26** - Animation library for smooth transitions
- **Lucide React 0.559.0** - Modern icon library
- **CSS** - Custom styling with utility classes

## Project Structure

```
inspire-engineering-services/
├── assets/                    # Static assets
│   ├── background video.mp4   # Hero section video
│   ├── eret.png              # Erection image
│   ├── fab.png               # Fabrication image
│   ├── group.jpg             # Team/group image
│   └── logo.png              # Company logo
├── components/               # React components
│   ├── About.tsx            # About section with company info
│   ├── Contact.tsx          # Contact form and information
│   ├── Hero.tsx             # Hero section with video background
│   ├── Leadership.tsx       # Leadership team section
│   ├── Navbar.tsx           # Navigation bar
│   ├── Portfolio.tsx        # Projects showcase
│   └── Services.tsx         # Services grid
├── App.tsx                  # Main app component
├── constants.ts             # App constants and data
├── types.ts                 # TypeScript type definitions
├── index.tsx                # App entry point
├── index.html               # HTML template
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Dependencies and scripts
└── README.md                # This file
```

## Sections

### 1. Hero Section
- Full-screen video background with overlay
- Company tagline and call-to-action buttons
- Animated text and elements
- Bottom info bar with key highlights (Safety, Precision, Timely)

### 2. About Section
- Company introduction and mission
- Key statistics (50+ projects, 17+ years experience, 0 safety incidents, 100% satisfaction)
- Core values with icons (Safety First, Innovation Driven, Client Centric)
- Bento-style image grid with visual storytelling

### 3. Leadership Section
- Team member profiles
- Company leadership information

### 4. Services Section
- 6 core services with detailed descriptions:
  - Fabrication & Erection
  - Equipment Installation
  - Boiler Maintenance
  - Civil Works
  - Shutdown Support
  - Annual Maintenance
- Interactive cards with hover effects
- Icon-based visual representation

### 5. Portfolio Section
- 6 featured projects with categories:
  - Conveyor Line Upgrade (Maintenance)
  - Rusty Pipeline Replacement (Fabrication)
  - Boiler Repair & Maintenance (Boiler Works)
  - Valve Overhauling (Servicing)
  - New Structures Construction (Civil)
  - Conveyor Frame Painting (Finishing)
- Image galleries with overlay effects
- Project descriptions on hover

### 6. Contact Section
- Contact form
- Company contact information
- Location details

## Getting Started

### Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd inspire-engineering-services
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file (if needed):
```bash
cp .env.local.example .env.local
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

### Build

Create a production build:
```bash
npm run build
```

The optimized files will be generated in the `dist/` directory.

### Preview

Preview the production build locally:
```bash
npm run preview
```

## Configuration

### Brand Colors

The project uses custom brand colors defined in the CSS:
- **Brand Black**: Primary text and backgrounds
- **Brand Orange**: Accent color for CTAs and highlights
- **Brand Dark**: Dark backgrounds for contrast sections

### Constants

All content data is centralized in `constants.ts`:
- Company name and tagline
- Navigation items
- Statistics
- Services list
- Projects portfolio

### Types

TypeScript interfaces are defined in `types.ts`:
- `Stat` - Statistics data structure
- `Service` - Service information structure
- `Project` - Project portfolio structure
- `NavItem` - Navigation item structure

## Customization

### Adding New Services

Edit `constants.ts` and add to the `SERVICES` array:
```typescript
{
  id: 7,
  title: "New Service",
  description: "Service description",
  icon: IconComponent
}
```

### Adding New Projects

Edit `constants.ts` and add to the `PROJECTS` array:
```typescript
{
  id: 7,
  title: "Project Name",
  category: "Category",
  description: "Project description",
  imageUrl: "https://example.com/image.jpg"
}
```

### Updating Company Information

Modify the constants in `constants.ts`:
- `COMPANY_NAME`
- `TAGLINE`
- `LOGO_URL`
- `STATS`

## Performance Optimization

- Lazy loading for images
- Code splitting with Vite
- Optimized animations with Framer Motion
- Minimal bundle size with tree-shaking
- Video optimization for hero section

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is proprietary and confidential. All rights reserved by Inspire Engineering Services.

## Contact

For inquiries about this website or IES services:
- Website: [Company Website]
- Email: [Contact Email]
- Phone: [Contact Phone]

---

**Built with ❤️ for Inspire Engineering Services**
