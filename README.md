# Tejas Sunil Pawar | Portfolio

**[View the live portfolio](https://tejas-pawar-portfolio.loyalsage16384.chatgpt.site/)**

I built this portfolio with [OpenAI Codex](https://openai.com/codex/), which helped design the layout, implement the interactive Three.js globe and test the navigation.

My portfolio covers my work in identity and access management at _VOIS India, including a Java utility for processing group and entitlement changes in batches. Two case studies explore [IRIS AI Assistant](https://github.com/Tejas-040303/iris-ai-assistant) and [ChefConnect](https://github.com/Tejas-040303/ChefConnect-BE).

## Run locally

Use Node.js 24 and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. The site requires no environment variables or backend. Email links open the visitor’s mail app.

## Production build

```sh
npm run build
npm run preview
```

Vite outputs the static site to `dist/`. The build uses relative asset URLs so it can be served from a subdirectory.

## How it works

Vite renders project cards, experience dates, skills and social links into HTML at build time. The interactive Three.js globe loads separately. A static SVG is available when WebGL is unavailable or a visitor prefers reduced motion.

| File | What to edit |
| --- | --- |
| `index.html` | Introduction, biography, work highlights, education and metadata |
| `src/content.js` | Profile links, roles, projects and skills |
| `vite.config.js` | HTML generation for reusable sections |
| `src/main.js` | Navigation, profile link copying and optional module loading |
| `src/scene.js` | Globe, particles and orbit rings |
| `src/motion.js` | GSAP transitions, Lenis scrolling and card interactions |
| `src/covers.js` | IRIS waveform illustration |
| `src/style.css` | Responsive layout and appearance |
| `public/` | Portrait, Manrope font and license, favicon, fallback graphic and search files |

## Deploy on Vercel

1. Select the branch containing this version. Set the project root to the repository root, replacing any previous `personal-portfolio` setting.
2. Select Vite, use `npm run build` and set the output directory to `dist`. The included `vercel.json` configures response headers.
3. If you move the site to a new domain, replace the current Sites URL in `index.html`, `public/robots.txt` and `public/sitemap.xml` with the final HTTPS address. Check the canonical URL, social image and sitemap after deploying.

## Earlier version

The [previous React implementation](https://github.com/Tejas-040303/Portfolio/tree/3878c03dbe047294c3b89198e2ccc29c2917a78d/personal-portfolio) remains available in Git history.

[GitHub](https://github.com/Tejas-040303) · [LinkedIn](https://www.linkedin.com/in/tejas-sunil-pawar/)
