# Design Guidelines: Saree E-Commerce Platform

## Design Approach

**Selected Approach:** Reference-Based (E-commerce + Cultural Elegance)

Drawing inspiration from high-end fashion e-commerce (Net-a-Porter, Farfetch) combined with successful Indian e-commerce platforms. The design honors the elegance and cultural significance of sarees while maintaining modern, conversion-focused e-commerce patterns.

**Key Design Principles:**
- Visual-first product presentation with large, detailed imagery
- Refined elegance reflecting the premium nature of traditional sarees
- Clear product information hierarchy supporting purchase decisions
- Generous whitespace creating a luxurious, uncluttered shopping experience

---

## Typography

**Font Families:**
- **Primary (Headings):** Playfair Display (serif) - Elegant, traditional feel for product names and section headers
- **Secondary (Body):** Inter (sans-serif) - Clean, highly readable for descriptions and UI elements
- **Accent (Labels):** Montserrat (sans-serif) - Modern, professional for prices, badges, CTAs

**Type Scale:**
- Hero Headlines: text-5xl to text-6xl, font-bold
- Product Names: text-2xl to text-3xl, font-semibold
- Section Headers: text-3xl to text-4xl, font-bold
- Body Text: text-base to text-lg, font-normal
- Metadata (price, stock): text-lg to text-xl, font-medium
- Small Labels: text-sm, font-medium

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24

**Container Strategy:**
- Full-width sections: w-full with inner max-w-7xl
- Product grids: max-w-6xl
- Content areas: max-w-4xl
- Detail pages: max-w-5xl

**Grid Patterns:**
- Product catalog: 4 columns desktop (lg:grid-cols-4), 2 columns tablet (md:grid-cols-2), 1 column mobile
- Featured products: 3 columns desktop (lg:grid-cols-3)
- Cart items: Single column with flex layout for item details

---

## Component Library

### Navigation
**Main Header:**
- Sticky navigation with logo left, search center, cart/account icons right
- Clean horizontal navigation for categories (Silk, Cotton, Designer, etc.)
- Search bar with autocomplete suggestions
- Cart icon with item count badge
- Height: h-16 for top bar, h-12 for category nav

### Homepage

**Hero Section:**
- Full-width immersive hero showcasing featured saree collection
- Height: min-h-[70vh] on desktop, min-h-[50vh] on mobile
- Large, high-quality lifestyle image of model wearing featured saree
- Overlay with gradient for text readability
- Centered content: Headline + subtext + primary CTA with backdrop blur effect
- Secondary navigation pills for quick category access below hero

**Featured Collections:**
- 3-column grid of category cards with hover effects
- Each card: Large image + category name + item count
- Spacing: gap-8 between cards, py-20 section padding

**New Arrivals:**
- 4-column product grid on desktop
- Product cards: Image (square aspect ratio) + Name + Price + Stock badge
- Quick view button on hover
- "View All" CTA at section end

**Why Shop With Us:**
- 3-column feature grid highlighting authenticity, quality, fast shipping
- Icons + headline + short description per feature
- Centered content, py-16 section

### Product Catalog

**Filters Sidebar (Desktop):**
- Fixed left sidebar (w-64) with filter groups
- Accordion-style filter categories (Type, Price Range, Availability, Fabric)
- Checkbox filters with item counts
- "Apply Filters" sticky button at bottom

**Product Grid:**
- Responsive grid filling remaining space
- Product cards with 3:4 aspect ratio images
- Hover: Subtle scale transform + overlay with "Quick View" button
- Card content: Image + Name + Price (large, bold) + Stock indicator
- Stock badge: "In Stock" (green) or "Low Stock" (amber) or "Out of Stock" (gray)

**Sorting & View Controls:**
- Horizontal bar above grid with: Results count + Sort dropdown + Grid/List toggle
- Mobile: Filters button opens modal overlay

### Product Detail Page

**Layout:** 2-column split (60/40)

**Image Gallery (Left):**
- Large main image with 1:1.3 aspect ratio
- Thumbnail strip below (4-5 thumbnails, horizontal scroll)
- Zoom on hover/tap
- Full-screen lightbox view

**Product Information (Right):**
- Product name (large, Playfair Display)
- Price (prominent, text-3xl)
- Stock availability with count ("8 pieces available")
- Detailed description with expandable sections:
  - Material & Care
  - Dimensions
  - Features
- Size/Color selectors (if applicable)
- Quantity selector (stepper input)
- Add to Cart button (large, full-width on mobile)
- Trust badges (Authentic Products, Secure Checkout)

### Shopping Cart

**Cart Page Layout:**
- 2-column: Cart items (left, 2/3 width) + Order summary (right, 1/3 width, sticky)
- Each cart item: Thumbnail + Details (name, variant) + Quantity stepper + Price + Remove button
- Empty cart state with illustration + "Continue Shopping" CTA

**Order Summary Card:**
- Subtotal, shipping estimate, total
- Promo code input
- "Proceed to Checkout" button (prominent)
- Trust badges and secure payment icons

### Admin Dashboard

**Layout:**
- Sidebar navigation (w-64, fixed)
- Main content area with page header + action buttons
- Data tables for product listings

**Product Management:**
- "Add New Product" prominent button
- Product table: Image thumbnail + Name + Price + Stock + Status + Actions
- Inline editing for stock quantities
- Bulk actions (delete, update status)

**Add/Edit Product Form:**
- Single column, max-w-3xl
- Image upload zone with drag-and-drop + preview
- Form fields: Name, Description (rich text), Price, Stock Quantity, Category, Fabric Type
- Tags/Labels input
- Save as Draft / Publish buttons

### Footer
- 4-column layout: Shop (categories), About, Customer Service, Connect
- Newsletter signup (email input + submit)
- Social media icons
- Payment method icons
- Copyright and policies links

---

## Images

**Hero Section:**
Include a large, high-quality lifestyle photograph showcasing a model wearing an elegant saree in a tasteful setting (garden, traditional architecture, or studio). The image should emphasize the drape, fabric texture, and rich colors. Use gradient overlay to ensure text readability.

**Category Cards:**
Each category features a detailed close-up or full-shot of representative sarees highlighting the fabric type (silk shimmer, cotton texture, embroidery detail).

**Product Images:**
- Professional product photography on neutral backgrounds
- Multiple angles showing drape, border details, pallu design
- Detail shots of embroidery, weave patterns, fabric texture
- Optional lifestyle shot showing the saree worn

**Empty States:**
Illustrations for empty cart, no search results, and no products available.

---

## Interactions & States

**Product Cards:**
- Hover: Subtle lift (shadow increase), scale-105 transform, "Quick View" overlay appears
- Loading: Skeleton screens maintaining layout structure

**Buttons:**
- Primary CTA: Large, rounded, with smooth hover scale
- Backdrop blur buttons on hero images for better visibility
- Clear focus states for accessibility

**Stock Indicators:**
- Color-coded badges: Green (in stock), Amber (low stock <5), Red (out of stock)
- Real-time updates when stock changes

**Animations:**
Use sparingly and purposefully:
- Page transitions: Smooth fade-ins
- Add to cart: Brief success animation with cart icon update
- Image gallery: Smooth transitions between images
- No autoplay carousels or distracting motion