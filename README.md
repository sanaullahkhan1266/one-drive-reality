# One Drive Realty — Landing Page

This is a React + Vite landing page for One Drive Realty using Tailwind CSS and Framer Motion with a black/white aesthetic and advanced animations.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Open http://localhost:5173

## Assets
Place images in `public/assets`:
- hero-building.jpg (hero image similar to the provided design)
- cyps.jpg (technology section)
- house1.jpg, house2.jpg, commercial1.jpg, farm1.jpg, office1.jpg (listings)

You can use any filenames; just update paths in `src/components/*` or `src/data/listings.js`.

## Sections Implemented
- Hero with animated badge and search/filters
- About One Drive Realty
- Key Services Overview (Agents, Clients, Developers)
- Featured Listings (filters by location/type/max price)
- Technology Edge (CYPS)
- Why Choose Us
- Testimonials & Partners
- Call to Action (contact + halal funding)
- Footer with links

## Theming
Tailwind config provides a minimalist black/white theme. Adjust in `tailwind.config.js`.

## Build
```bash
npm run build
npm run preview
```
