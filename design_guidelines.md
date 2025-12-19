# Salon Website Design Guidelines

## Design Approach
**Reference-Based Approach** drawing inspiration from premium beauty and lifestyle brands (Glossier, Sephora, Goop) with sophisticated minimalism and elegant visual storytelling.

## Core Design Principles
- Luxurious simplicity with generous breathing room
- Photography-forward presentation showcasing salon atmosphere and results
- Refined, feminine aesthetic without being overly ornamental
- Trust-building through professional imagery and clear service presentation

## Typography System

**Font Families:**
- Primary: 'Cormorant Garamond' (serif) - Headings and display text
- Secondary: 'Inter' (sans-serif) - Body text and UI elements

**Hierarchy:**
- Hero Headlines: text-6xl lg:text-7xl, font-light
- Section Headers: text-4xl lg:text-5xl, font-light
- Subheadings: text-2xl lg:text-3xl, font-normal
- Body Text: text-base lg:text-lg, font-normal
- Small Text/Labels: text-sm, tracking-wide, uppercase

## Layout System

**Spacing Primitives:** Tailwind units of 4, 8, 12, 16, 24
- Section padding: py-16 lg:py-24
- Component spacing: space-y-8 lg:space-y-12
- Grid gaps: gap-8 lg:gap-12

**Container Strategy:**
- Full-width hero sections
- Content sections: max-w-7xl mx-auto px-6
- Text-heavy content: max-w-4xl

## Page Structure

### Hero Section (80vh)
Full-width background image (salon_1766140256953.webp) with subtle dark overlay
- Centered content with elegant headline + subheadline
- Primary CTA button with backdrop-blur-md background
- Trust indicator: "Serving [City] Since [Year]"

### Services Showcase
Three-column grid (single column mobile) featuring service categories
- Clean service cards with image headers
- Service name, brief description, starting price
- "Learn More" links per card

### Visual Gallery
Masonry grid or 2-column alternating layout showcasing:
- Salon interior (salon image)
- Model/styling results (model_1766140256952.jpg)
- Before/after transformations (image_1766140246215.png)
- Treatment close-ups

### Team Introduction
Two or three-column grid with professional headshots
- Stylist name, specialty, brief bio
- "Book with [Name]" CTAs

### Testimonials
Single-column centered layout with elegant quotation styling
- Client name and service received
- Rotating carousel or stacked cards

### Booking CTA Section
Full-width section with soft background treatment
- Large headline emphasizing ease of booking
- Primary action button + phone number alternative
- Hours of operation and location info

### Footer
Three-column layout (stacks on mobile)
- Column 1: Quick links (Services, Team, Gallery, Contact)
- Column 2: Contact information and hours
- Column 3: Social media links + newsletter signup
- Bottom bar: Copyright, privacy policy, terms

## Component Library

**Buttons:**
- Primary: Rounded full, generous padding (px-8 py-4), uppercase tracking
- On images: backdrop-blur-md with semi-transparent background
- Ghost variant for secondary actions

**Cards:**
- Soft shadow (shadow-lg)
- Rounded corners (rounded-xl)
- Hover lift effect (transform transition)

**Forms:**
- Input fields: Rounded-lg, border focus states
- Labels: Uppercase, small, tracking-wide
- Booking form: Single column, generous spacing

**Navigation:**
- Sticky header with logo left, menu right
- Transparent on hero, solid background on scroll
- Mobile: Hamburger menu with full-screen overlay

## Images Strategy

**Primary Images:**
1. **Hero:** salon_1766140256953.webp - Full-width, subtle overlay
2. **Services/About:** model_1766140256952.jpg - Professional styling shot
3. **Gallery/Transformation:** image_1766140246215.png - Before/after showcase

**Placement:**
- Hero: Full viewport background
- Services section: Card headers or alternating with text
- Gallery: Dedicated masonry section below services
- Team section: Circular cropped professional photos
- Additional imagery: Stock photos for treatments/products as needed

**Hero Image:** Yes - Full-width, immersive salon atmosphere shot

## Interactions & Motion

**Minimal, Purposeful Animations:**
- Subtle fade-in on scroll for sections
- Card hover lift (scale 1.02)
- Smooth scroll for anchor navigation
- Image gallery lightbox on click

**No Distracting Effects:**
- Skip parallax and complex scroll-triggered animations
- Focus on smooth, elegant transitions

## Responsive Behavior

- Navigation: Full menu → Hamburger at md breakpoint
- Grids: 3-column → 2-column → 1-column (lg → md → base)
- Typography: Scale down by 1-2 sizes on mobile
- Hero height: 80vh → 60vh on mobile
- Padding: Reduce by ~30% on mobile viewports

---

**Design Directive:** Create a refined, photography-rich experience that communicates luxury and professionalism while maintaining accessibility and ease of booking. Every element should reinforce trust and showcase the salon's expertise.