# React + Vite + Tailwind Starter

A small, clean starting point for React apps, maintained by [SR Web Makers](https://srwebmakers.com).

## What is included

- React 19 with React Router (shared layout, home, about and not-found pages)
- Vite for fast development and optimised builds
- Tailwind CSS 4 with a custom theme in `src/index.css`
- A reusable `Button` component
- ESLint with React Hooks rules
- MIT licence

## Getting started

```bash
git clone https://github.com/sr-web-makers/react-vite-tailwind-starter.git
cd react-vite-tailwind-starter
npm install
npm run dev
```

Open http://localhost:5173.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check the code with ESLint |

## Project structure

```
src/
  components/   shared components (Layout, Button)
  pages/        one file per route
  App.jsx       route table
  index.css     Tailwind import and theme colours
  main.jsx      app entry point
```

## Deploying

Run `npm run build` and serve the `dist` folder from any static host. For client-side routing, send all unknown paths to `index.html`. With Nginx:

```nginx
location / {
  try_files $uri /index.html;
}
```

## Licence

[MIT](LICENSE)
