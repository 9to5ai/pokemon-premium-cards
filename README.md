# Premium Pokémon Vault

A beautiful, interactive collector dashboard tracking the most premium Pokémon cards on earth.

## Stack
- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Features
- Premium dark-mode-first collector UI
- Interactive ranking engine with adjustable collector priorities
- Spotlight vault for elite cards
- Market pulse / grail index visual
- Responsive layout for mobile, tablet, and desktop
- SEO metadata and polished card visuals

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm run build
npm run start
```

## Deploy to GitHub and Vercel

```bash
git add .
git commit -m "feat: build premium pokemon vault"
gh repo create pokemon-premium-cards --public --source .
git push -u origin main
vercel --prod --yes
```

## Notes
- Market values are illustrative ranges based on public collector lore.
- The site is designed as a luxury-style watchlist, not a live pricing oracle.
