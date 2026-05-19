# MyGom Ceramics

A minimal web storefront for a small ceramics studio. Oriental aesthetic, focused on product showcase and sales.

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, featured pieces, philosophy |
| `/products` | Full catalog with category filter |
| `/products/[id]` | Product detail with add-to-cart |
| `/cart` | Cart with quantity controls |
| `/checkout` | Order form + confirmation |

## Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** — custom cream palette, Cormorant Garamond + Inter fonts
- **Cart** — React context + localStorage, no backend required

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Adding real product images

Product images are currently rendered as color placeholders. To use real photos:

1. Add images to `public/images/` (e.g. `celadon-tea-set.jpg`)
2. In `src/data/products.ts`, add an `image` field to each product
3. Replace the `<div style={{ backgroundColor: product.color }}>` blocks in `ProductCard.tsx` and `products/[id]/page.tsx` with `<Image src={product.image} ... />`

## Deployment

Deploy to Vercel with zero config — push to GitHub and import the repo.
