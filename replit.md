# First Floor Hairfashion - Salon Website

## Overview

A professional website for First Floor Hairfashion, a hair salon located in Amersfoort, Netherlands. The project is a full-stack TypeScript application with a React frontend and Express backend, featuring a static marketing website with a premium, feminine aesthetic inspired by luxury beauty brands like Glossier and Sephora.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React SPA** with Vite as the build tool and dev server
- **Wouter** for client-side routing (lightweight alternative to React Router)
- **TanStack React Query** for server state management and API calls
- **Tailwind CSS** with custom design tokens for styling
- **Shadcn/UI** component library (New York style variant) built on Radix UI primitives
- **TypeScript** throughout with path aliases (`@/` for client, `@shared/` for shared code)

### Static Marketing Site
- Separate static HTML/CSS/JS site in `/static` directory
- Dutch language content targeting local Amersfoort audience
- Mobile-first responsive design with custom CSS variables
- Typography: Cormorant Garamond (headings) + Inter (body text)
- Warm, professional color palette with premium salon aesthetic

### Backend Architecture
- **Express.js** server with TypeScript
- **Drizzle ORM** for database operations with PostgreSQL
- Modular route registration pattern in `server/routes.ts`
- In-memory storage adapter pattern (`server/storage.ts`) that can be swapped for database storage
- Vite middleware integration for development HMR

### Build System
- **Vite** for frontend bundling with React plugin
- **esbuild** for server bundling with selective dependency bundling
- Production build outputs to `dist/` directory
- Server builds to CommonJS format for Node.js compatibility

### Project Structure
```
client/           # React frontend application
  src/
    components/ui/  # Shadcn UI components
    hooks/          # Custom React hooks
    lib/            # Utilities and query client
    pages/          # Page components
server/           # Express backend
shared/           # Shared types and schemas (Drizzle + Zod)
static/           # Static marketing website (HTML/CSS/JS)
```

## External Dependencies

### Database
- **PostgreSQL** via `DATABASE_URL` environment variable
- **Drizzle ORM** with `drizzle-kit` for migrations
- **drizzle-zod** for schema-to-validation integration

### UI Component Libraries
- **Radix UI** primitives (dialog, dropdown, tabs, accordion, etc.)
- **Shadcn/UI** component implementations
- **Lucide React** for icons
- **Embla Carousel** for carousels
- **cmdk** for command palette functionality

### Fonts (Google Fonts)
- Cormorant Garamond (serif headings)
- Inter (sans-serif body)
- DM Sans, Fira Code, Geist Mono (additional variants)

### Development Tools
- **Replit plugins** for development (cartographer, dev-banner, error overlay)
- TypeScript with strict mode
- PostCSS with Tailwind and Autoprefixer