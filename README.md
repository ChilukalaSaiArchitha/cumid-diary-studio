# CUMID Diary Studio

A responsive, interactive diary experience built with React, TypeScript, Vite, CSS, and Framer Motion. CUMID lets visitors explore journal covers, personalize a diary, write in a digital journal, save designs, match a cover to their mood, doodle on a scratchpad, and try a lightweight demo shopping bag.

## Live preview

https://cumid-diary-studio.vercel.app/

## Source code

https://github.com/SaiArchitha/cumid-diary-studio

## Features

### Interactive diary cover previewer
- Animated 3D-style cover preview with flip and rotation interactions.
- Multiple cover colourways and collection cards.
- Customization studio with themes, typography, foil options, layouts, text controls, image uploads, and scrapbook elements.

### Mood-based cover matcher
- Choose a mood and receive a matching diary recommendation.
- Add the recommended diary directly to the demo shopping bag.

### Doodle and scratchpad
- Pointer-based drawing that supports mouse, stylus, and touch.
- Custom ink colour and brush size, eraser, undo, clear, and PNG export.
- Quick-thought text area for a short note during the session.

### Shopping and micro-interactions
- Demo product cards with favourite toggles.
- Persistent favourites and demo cart using browser local storage.
- Quantity controls, item removal, subtotal calculation, and toast feedback.
- Animated transitions and responsive drawer interactions.

### Diary editor and collection
- Write and edit diary entries.
- Save customized diary designs and revisit them in My Collection.
- Browser-local persistence; data is not synced between devices.

## Tech stack

- React 19
- TypeScript
- Vite
- CSS and Tailwind CSS 4 tooling
- Framer Motion
- Lucide React
- Browser Canvas API
- LocalStorage for local demo persistence

## Getting started

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
git clone https://github.com/SaiArchitha/cumid-diary-studio.git
cd cumid-diary-studio
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Deployment

The project is configured for Vercel's Vite preset. Use:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

## Accessibility and responsive behaviour

The interface uses semantic sections, labelled controls, pressed states for toggles, visible keyboard focus, a labelled drawing surface, live toast announcements, touch-friendly canvas pointer events, and reduced-motion CSS support. Test with keyboard navigation and a screen reader on target devices before production release.

## Demo limitations

This is a frontend prototype. The shopping bag is a demo interaction only: no checkout, payment, inventory, or order submission is connected. Diary designs, favourites, and cart contents are stored in the current browser's local storage and are not backed up to a server.

## Author

**Sai Architha**

GitHub: https://github.com/SaiArchitha
