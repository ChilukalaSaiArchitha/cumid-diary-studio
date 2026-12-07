# CUMID — Interactive 3D Diary Customization Studio

**Design your memories. Customize your story.**

[Live Demo](https://cumid-diary-studio.vercel.app/) · [GitHub Repository](https://github.com/ChilukalaSaiArchitha/cumid-diary-studio)

---

## Overview

CUMID is a web-based interactive diary customization studio that allows users to design personalized digital diaries through an intuitive and visually engaging interface.

The application combines interactive 3D previews, customizable diary covers, scrapbook-style elements, and a personalized diary editing experience. Users can experiment with different visual styles, upload photographs, arrange design elements, and save their creations in a personal collection.

The project demonstrates modern frontend development practices, component-based architecture, interactive UI design, animation, and responsive web development.

## Key Features

### 1. Diary Customization
- Multiple diary cover colors and themes.
- Customizable typography, fonts, and text alignment.
- Multiple cover layouts and design styles.
- Editable titles, subtitles, symbols, and decorative elements.
- Gold, silver, and rose-gold foil styling options.

### 2. Interactive 3D Preview
- Dynamic 3D diary cover visualization.
- Interactive rotation and preview controls.
- Front and back cover inspection.
- Smooth transitions and animated interactions.

### 3. Scrapbook Studio
- Upload personal photographs.
- Add and arrange scrapbook elements.
- Move, rotate, and customize uploaded images.
- Create personalized scrapbook-inspired designs.

### 4. Diary Editor
- Create and personalize diary pages.
- Explore different page layouts.
- Customize the digital writing experience.

### 5. My Collection
- Save customized diary designs.
- View previously saved creations.
- Manage personal diary collections.
- Persist designs using browser LocalStorage.

### 6. Responsive User Interface
- Responsive layouts for desktop, tablet, and mobile devices.
- Interactive navigation and customization controls.
- Consistent user experience across screen sizes.

## Technology Stack

| Technology | Application |
|---|---|
| React | Component-based user interface |
| TypeScript | Type-safe application development |
| Vite | Development server and build tooling |
| CSS | Styling and responsive layouts |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animations and interactive transitions |
| Lucide React | Interface icons |
| LocalStorage | Browser-based data persistence |

## Application Structure

```text
cumid-diary-studio/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── CustomizationStudio.tsx
│   │   ├── DiaryEditor.tsx
│   │   ├── DiaryEditor.css
│   │   ├── MyCollection.tsx
│   │   └── MyCollection.css
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/SaiArchitha/cumid-diary-studio.git
```

**2. Navigate to the project directory**

```bash
cd cumid-diary-studio
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit `http://localhost:5173` in your browser.

## Production Build

Generate an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment

CUMID is deployed using Vercel.

**Live Application:** https://cumid-diary-studio.vercel.app/

## Data Persistence

The application currently uses browser LocalStorage to store customized diary designs and collection data.

Saved data is specific to the browser and device in which it was created. The current implementation does not require a separate backend or cloud database.

## Project Objective

The primary objective of CUMID is to develop an interactive and visually engaging digital diary platform that demonstrates:

- Modern React and TypeScript development.
- Reusable component-based architecture.
- Interactive 3D-style UI experiences.
- Dynamic customization and state management.
- Image upload and manipulation.
- Responsive frontend development.
- Browser-based data persistence.

## Future Enhancements

- Cloud-based synchronization and user accounts.
- Export customized diaries as PDF or images.
- Additional 3D effects and page-turn animations.
- More templates, themes, and customization options.
- Cross-device access to saved collections.

---

*Developed as a creative frontend project using React, TypeScript, and modern web technologies.*
