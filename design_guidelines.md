# Padel Club Manager - Design Guidelines

## Design Approach

**Selected Approach:** Hybrid Reference-Based  
Drawing inspiration from modern sports platforms (Nike Training Club, Strava) for energy and motion, combined with clean booking interfaces (Airbnb, Booking.com) for reservation flows, and professional dashboard patterns (Linear, Vercel) for admin panels.

**Core Principle:** Athletic elegance - merging the energy of sports with the precision of professional software.

**User-Specified Aesthetic:** Modern, sporty, clean design with dark theme foundation and luminous green accent (#00F260) following EtherCode-style luminous details.

---

## Typography System

**Font Families:**
- Primary: Inter (clean, modern readability for UI and body text)
- Display: Space Grunge or alternative bold sans for hero headlines and section titles
- Monospace: JetBrains Mono for admin data tables and time displays

**Hierarchy:**
- Hero Headlines: text-5xl to text-7xl, font-bold, tracking-tight
- Section Headers: text-3xl to text-4xl, font-semibold
- Subsections: text-xl to text-2xl, font-medium
- Body Text: text-base, font-normal, leading-relaxed
- Metadata/Labels: text-sm, uppercase tracking-wide for court types, status badges
- Data/Numbers: Monospace font for times, dates, statistics in dashboards

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 8, 12, 16, 24 for consistent rhythm
- Micro-spacing (gaps, padding): 2, 4
- Component internal spacing: 8, 12
- Section spacing (vertical): 16, 24 on mobile, 24, 32 on desktop
- Page margins: px-4 mobile, px-8 tablet, px-12 desktop with max-w-7xl containers

**Grid Philosophy:**
- Landing sections: Full-width with inner max-w-7xl constraint
- Court listings: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 with gap-6
- Admin dashboard: Asymmetric grid mixing 2/3 + 1/3 splits for KPIs
- Reservation calendar: Full-width responsive table transitioning to cards on mobile

**Vertical Rhythm:**
- Landing sections: py-16 md:py-24 lg:py-32
- Dashboard sections: py-8 md:py-12
- Component internal: p-6 to p-8

---

## Component Library

### Navigation
- Fixed header with backdrop blur (sticky top-0 backdrop-blur-md)
- Logo left, navigation center, user profile/CTA right
- Mobile: Hamburger menu expanding to full overlay
- Active states: Underline indicator with green accent

### Landing Page Components

**Hero Section (100vh on desktop, 80vh mobile):**
- Full-bleed background image of illuminated padel courts at night/dusk
- Overlay gradient for text legibility
- Large headline with subtext centered or left-aligned
- Dual CTA buttons: Primary "Reservar Ahora" + Secondary "Ver Canchas"
- Buttons with blurred backgrounds (backdrop-blur-sm bg-white/10) - no hover/active states specified here
- Scroll indicator at bottom

**Facility Information:**
- 3-column grid (lg:grid-cols-3) with icons, titles, descriptions
- Address, hours, pricing tiers displayed as cards
- Each card: Icon at top, bold title, descriptive text below

**Gallery Section:**
- Masonry-style image grid showcasing courts, facilities, players in action
- grid-cols-2 md:grid-cols-3 lg:grid-cols-4 with varied aspect ratios
- Hover effect: Subtle scale transform and overlay with court name

**Bar & Confitería Section:**
- Center-aligned with "Coming Soon" badge
- Teaser image with blur effect
- Sign-up form for launch notifications

**Footer:**
- 4-column layout: Logo/tagline, quick links, contact info, social media
- EtherCode branding in bottom corner
- Newsletter signup integrated

### Dashboard Components

**User Dashboard:**
- Welcome banner with user name and quick stats (reservations this month, favorite court)
- Court availability displayed as large cards with:
  - Court image with type badge overlay (Césped/Cemento)
  - Court name and brief description
  - "Ver Disponibilidad" button leading to calendar modal
- Calendar/time picker: Week view default with hourly slots
  - Available slots: Green border indicator
  - Reserved slots: Dimmed with lock icon
  - Selected slot: Filled green background

**Reservation Cards (History):**
- Timeline-style vertical list
- Each reservation: Court image thumbnail, date/time in monospace, status badge
- Action buttons: "Cancelar" (if >2hrs away) or "Ver Detalles"

**Admin Dashboard:**

KPI Cards (grid-cols-1 md:grid-cols-2 lg:grid-cols-4):
- Large number display (text-4xl monospace)
- Icon left, metric name, percentage change indicator
- Border accent on left side in green for active metrics

Court Management Table:
- Responsive table with Shadcn Table component
- Columns: Image thumbnail, Name, Type, Status toggle, Actions (Edit/Delete icons)
- Bulk actions toolbar when rows selected

Reservation Management:
- Filterable table with date range picker
- Status color coding via badges
- Quick action dropdown: Approve/Cancel/Reschedule

User Management:
- Card-based layout with avatar, name, email, role badge
- Toggle switches for active/blocked status
- Role change dropdown (User/Admin)

### Form Elements
- Shadcn UI Input components with consistent styling
- Floating labels for modern feel
- Error states with red accent and inline messaging
- Date/time pickers with calendar popover using Shadcn Calendar

### Modals & Overlays
- Shadcn Dialog for reservation confirmations
- Full-screen takeover for court booking flow
- Toast notifications (bottom-right) for success/error states

---

## Animations & Interactions

**Strategic Animation Usage (Minimal):**
- Hero section: Subtle parallax on scroll (10-20% transform)
- Court cards: Scale on hover (scale-105 transition-transform)
- Navigation: Slide-in from top on scroll-up
- Page transitions: Fade-in with stagger for dashboard elements
- NO complex animations on buttons - rely on Shadcn defaults

**Motion Principles:**
- Duration: 200-300ms for micro-interactions
- Easing: ease-in-out for natural feel
- Stagger children: 50ms delay between list items appearing

---

## Images

**Required Images:**

1. **Hero Image:** Full-width dramatic shot of illuminated padel courts at night or during golden hour, showing players in action. Conveys energy and premium quality.

2. **Court Images:** Individual photos for each court type (césped and cemento), well-lit, showing the full court from an elevated angle.

3. **Facility Gallery (6-8 images):**
   - Courts from different angles
   - Players enjoying the facility
   - Locker rooms/amenities
   - Social areas
   - Lighting/ambiance shots

4. **Placeholder for Bar Section:** Blurred or dimmed preview image with "Coming Soon" overlay.

5. **User/Admin Avatars:** Circular avatar placeholders using initials or profile photos.

---

## Responsive Behavior

**Breakpoints:**
- Mobile-first approach
- sm: 640px (tablets portrait)
- md: 768px (tablets landscape)
- lg: 1024px (desktop)
- xl: 1280px (large desktop)

**Key Adaptations:**
- Navigation: Hamburger menu below md breakpoint
- Court grid: 1 column mobile, 2 tablet, 3 desktop
- Admin tables: Transform to stacked cards on mobile
- Hero text: Reduce from text-7xl to text-4xl on mobile
- Spacing: Reduce section py values by 30-40% on mobile

---

## Accessibility Commitments

- All form inputs with visible labels and ARIA attributes
- Focus states with green outline (ring-2 ring-green-500)
- Keyboard navigation through all interactive elements
- Sufficient contrast ratios maintained in dark theme
- Screen reader announcements for status changes
- Alt text for all court and facility images

---

This design creates a premium, sporty atmosphere that balances visual appeal with functional efficiency, positioning the padel club as modern and professional while maintaining the energy of athletic competition.