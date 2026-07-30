# Clog Heroes - Plumbing Website

Professional plumbing, sewer, and drain services website for Fredericksburg, VA area.

## Live Preview

🌐 **https://clog-heroes.pages.dev**

## Tech Stack

- **Framework:** [Astro](https://astro.build/) v7 (Static Site Generation)
- **Hosting:** Cloudflare Pages
- **Styling:** CSS Custom Properties (token-based design system)
- **SEO:** Schema.org structured data, sitemap, robots.txt

## Features

- 🎨 **Token-based theming** - Easy rebrand via `tokens.css`
- 🤖 **AI Chatbot** - Conversational assistant with quick actions
- 💰 **Price Estimator** - Interactive service cost calculator
- 📱 **Mobile-first** - Responsive design with sticky CTAs
- ♿ **Accessible** - WCAG 2.1 AA compliant color contrast
- ⚡ **Performance** - Zero client JS, optimized images, system fonts

## Project Structure

```
src/
├── assets/          # Images (auto-optimized by Astro)
├── components/      # Reusable Astro components
├── content/         # Markdown content (services)
├── data/            # Business data, FAQs
├── layouts/         # Page layouts
├── pages/           # Routes
├── styles/          # CSS (tokens + global)
└── utils/           # Schema generators
```

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server (requires Node ≥22.12.0)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

```bash
# Deploy to Cloudflare Pages
npx wrangler pages deploy dist --project-name=clog-heroes
```

## Design Rationale

See [DESIGN-RATIONALE.md](DESIGN-RATIONALE.md) for brand direction, typography/color decisions, and implementation details.

## License

ISC
