# Momentum Planner

A premium wall-calendar experience built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

The app combines a glassmorphism calendar, animated month transitions, drag-select date ranges, swipe navigation on mobile, and a persistent sticky notes board with drag, resize, and color variants.

## Highlights

- Next.js 14 App Router with TypeScript
- Tailwind-first UI with responsive desktop/mobile layouts
- Client-side only architecture that is Vercel deploy safe
- Animated month flip for hero, month title, and calendar grid
- Date range selection with mouse drag, touch drag, keyboard navigation, and hover preview
- Mobile swipe gestures for month navigation
- Sticky notes board with:
  - multiple notes
  - color variants
  - drag to reorder
  - resize support
  - localStorage persistence
- Canvas-based dominant color extraction from the hero image
- Accessibility support with focus rings, ARIA grid semantics, and keyboard navigation
- Mount-safe rendering to avoid hydration mismatch

## Tech Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- Framer Motion
- date-fns
- classnames
- lucide-react

## Project Structure

```text
app/
components/
calendar/
notes/
hero/
hooks/
lib/
styles/
```

## Main Features

### Premium wall calendar UI

- Desktop layout: sticky notes board on the left, calendar experience on the right
- Mobile layout: hero, calendar, notes
- Glassmorphism cards, soft shadows, floating accents, rounded surfaces
- Hero image with dynamic accent color extraction

### Calendar interactions

- Previous/next month navigation
- Animated month transitions
- Drag to select a date range
- Hover preview for range extension
- Today ring indicator
- Keyboard navigation with arrow keys
- Tab/focus support
- Mobile swipe left/right for month changes

### Sticky notes board

- Create multiple notes
- Choose from yellow, blue, green, and pink note styles
- Delete notes
- Drag notes to reorder
- Resize notes on the board
- Persistent storage using `localStorage`

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### 3. Create a production build

```bash
npm run build
```

### 4. Run production server locally

```bash
npm run start
```

## Deployment Safety

This project is designed to be deployment safe for Vercel and static-friendly client rendering.

### Included safeguards

- `"use client"` is applied where browser APIs are needed
- `window`, `document`, `localStorage`, and canvas APIs are only used in client components/hooks
- mount-safe rendering avoids hydration mismatch for date-based and browser-only UI
- no server-only code paths
- production build validated with `npm run build`

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Key Files

- `components/app-shell.tsx` - app composition and mount-safe shell
- `hero/hero-section.tsx` - hero UI, month animation, canvas accent extraction
- `calendar/calendar-panel.tsx` - calendar wrapper and mobile swipe handling
- `calendar/calendar-grid.tsx` - date grid, range selection, keyboard support, ARIA behavior
- `notes/notes-panel.tsx` - sticky notes board UI
- `notes/components/sticky-note.tsx` - draggable and resizable sticky note card
- `hooks/use-calendar.ts` - shared calendar state and interaction logic
- `hooks/use-notes.ts` - sticky notes persistence and board actions

## Accessibility

The calendar includes:

- focus-visible rings
- keyboard navigation
- ARIA grid roles
- `aria-selected` on date cells
- `aria-current="date"` for today
- readable date labels for assistive technologies

## Performance Notes

- Calendar grid is memoized
- Day cells are memoized to reduce unnecessary re-renders
- Accent extraction samples a small canvas for lightweight color analysis
- Motion is scoped to interactive UI instead of global heavy animation

## Build Status

Production build passes successfully:

```bash
npm run build
```

## License

Private project.
