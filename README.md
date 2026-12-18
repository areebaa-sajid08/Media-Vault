# React + Vite

## API environment variables

The app uses Unsplash, GIPHY, and Pixabay for media. Copy `.env.example` to `.env` for local development and add the matching variables to Vercel:

```text
VITE_UNSPLASH_KEY=...
VITE_GIPHY_KEY=...
VITE_PIXABAY_KEY=...
```

In Vercel, open **Project Settings > Environment Variables**, add all three variables for Production and Preview, then redeploy. Vite embeds `VITE_*` variables at build time, so changing a variable requires a new deployment.

The GIPHY key in the local `.env` currently returns `401 Unauthorized` and must be replaced with an active GIPHY API key.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
