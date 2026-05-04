# NexQML Website

Responsive React/Vite website for NexQML Research Labs, with a custom Three.js research-field background and editorial lab-style sections.

## Getting Started

```bash
npm install
npm run dev
```

The local dev server runs on the Vite default URL unless another port is already in use.

## Available Scripts

```bash
npm run dev      # start local development server
npm run build    # create production build
npm run preview  # preview production build locally
npm run lint     # run ESLint
```

## Project Structure

```text
src/
  components/     React sections and Three.js scene
  assets/         local image assets
public/           static files served by Vite
```

## Deployment

Build output is generated in `dist/`.

```bash
npm run build
```

The `dist/` folder is intentionally ignored by Git. Deploy using your hosting provider's build step, or publish the generated output separately if needed.
