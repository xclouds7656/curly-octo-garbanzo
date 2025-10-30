# Web Scaffold

A lightweight frontend scaffold powered by [Vite](https://vitejs.dev/) with TypeScript and SCSS support. The project is ready for multi-page websites and ships with sensible defaults so the team can focus on building features instead of boilerplate.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- [npm](https://www.npmjs.com/) (bundled with Node.js)

## Getting started

Clone the repository and install dependencies:

```bash
npm install
```

### Development server

Start the Vite development server with hot module replacement:

```bash
npm run dev
```

The command prints a local URL (default `http://localhost:5173`) where all HTML entry points are served. Changes to TypeScript, SCSS, and HTML files automatically refresh the browser.

### Production build

To generate an optimized production build:

```bash
npm run build
```

The compiled assets are emitted to the `dist/` directory.

### Preview production build

Serve the production build locally to verify everything works as expected:

```bash
npm run preview
```

## Project structure

```
├── about.html
├── contact.html
├── index.html
├── package.json
├── src
│   ├── assets
│   │   └── .gitkeep
│   ├── main.ts
│   └── styles
│       └── main.scss
├── tsconfig.json
└── vite.config.ts
```

- `src/main.ts` is the TypeScript entry point shared by all pages.
- `src/styles/main.scss` contains the global styles compiled by Vite.
- `src/assets/` is available for images, fonts, and other static assets.
- HTML files in the project root act as individual pages during development and are configured as build inputs in `vite.config.ts`.

## Customization tips

- Add additional pages by creating new HTML files alongside `index.html` and referencing them in `vite.config.ts`.
- Use modular SCSS partials to keep styles organized. Import them from `src/styles/main.scss` or directly from TypeScript modules.
- When adding third-party libraries, install them with `npm install <package>` and import them where needed.

Happy building!
