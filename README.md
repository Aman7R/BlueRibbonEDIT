# Furrow - Video Production Studio Website

A stunning video production company website inspired by Awwwards designs. Built with React, Vite, Framer Motion, and Styled Components.

## Features

- Custom animated cursor
- Interactive canvas overlay on video banner
- Smooth scroll animations with Framer Motion
- Dark/Light theme toggle
- Full-screen navigation with video previews
- Accordion services section
- Responsive design

## Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite 4
- **Animation:** Framer Motion
- **Styling:** Styled Components
- **Routing:** React Router DOM
- **Intersection Observer:** react-intersection-observer

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Extract the project files
2. Navigate to the project directory:
   ```bash
   cd furrow-vite
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Project Structure

```
furrow-vite/
├── public/              # Static assets
├── src/
│   ├── assets/
│   │   ├── svg/        # SVG icons
│   │   └── video/      # Video files
│   ├── components/
│   │   ├── homepage/   # Homepage sections
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── customCursor.jsx
│   │   └── navigation.jsx
│   ├── context/        # React context
│   ├── hooks/          # Custom hooks
│   ├── styles/         # Styled components
│   ├── App.jsx
│   ├── Layout.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Credits

Original design by [Aditya Yaduvanshi](https://github.com/adityayaduvanshi/awwwards-website-1)

Converted to Vite + React project.
