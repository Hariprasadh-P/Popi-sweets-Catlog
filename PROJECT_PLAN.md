# 🍬 Sweets & Snacks Catalog Website — Project Plan

**Prepared for:** Master
**Purpose:** A simple, modern, easily-editable catalog website to show on your phone/laptop when visiting shops — displaying your sweets & snacks products, categorized, with prices.

---

## 1. Goal & Core Requirement

> "I constantly add/remove a product or change a price — the design must be edited in ONE place with minimal code changes, then redeployed."

This single requirement drives every architecture decision below: **all product data lives in ONE file**. You will never touch HTML/CSS/component logic to add a product — only edit a data file and push.

---

## 2. Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | **Angular (TypeScript, HTML, CSS)** | Matches your stack; component-based, easy to maintain |
| Backend | **None** | Not needed — static site is enough, keeps it free & simple |
| Database | **None (JSON/TS data file)** | You edit products in a single `products.ts` file — no DB, no API, no server cost |
| Hosting | **Netlify / Vercel / GitHub Pages (Free tier)** | Push → auto-deploy in ~1 min, zero cost |
| Animations | **Angular Animations API + CSS transitions** | Smooth, modern, native to Angular — no heavy extra libraries |

> Since there's no backend/DB, this is a **pure static Angular app**. Fewer moving parts = fewer things to break when you're standing in a shop trying to show your catalog.

---

## 3. Site Structure (Pages/Sections)

```
Dashboard (Home)
 ├── Business intro / banner / logo
 ├── Quick stats (Total Products, Categories) — optional, auto-calculated
 └── "View Catalog" CTA

Catalog
 ├── Category Tabs: 🍬 Sweets | 🥨 Snacks
 └── Sub-category Filter Chips: All | Packaged | Jarred | Others
      └── Product Grid (Cards: Image, Name, Price, Sub-category tag, Availability)

Product Detail (optional modal, not separate page)
 └── Bigger image, description, price, weight/quantity
```

---

## 4. Folder Structure (Angular Project)

```
sweets-catalog/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   └── models/
│   │   │       └── product.model.ts        ← Product TypeScript interface
│   │   ├── data/
│   │   │   └── products.data.ts            ← ⭐ YOUR EDITABLE FILE (all products here)
│   │   ├── components/
│   │   │   ├── dashboard/
│   │   │   │   ├── dashboard.component.ts
│   │   │   │   ├── dashboard.component.html
│   │   │   │   └── dashboard.component.css
│   │   │   ├── catalog/
│   │   │   │   ├── catalog.component.ts
│   │   │   │   ├── catalog.component.html
│   │   │   │   └── catalog.component.css
│   │   │   ├── product-card/
│   │   │   │   ├── product-card.component.ts
│   │   │   │   ├── product-card.component.html
│   │   │   │   └── product-card.component.css
│   │   │   └── product-modal/
│   │   │       ├── product-modal.component.ts
│   │   │       ├── product-modal.component.html
│   │   │       └── product-modal.component.css
│   │   ├── app.routes.ts
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   └── app.component.css
│   ├── assets/
│   │   ├── images/
│   │   │   └── products/                   ← product photos go here
│   │   └── logo.png
│   ├── styles.css                          ← global theme (colors, fonts)
│   └── index.html
├── angular.json
├── package.json
└── README.md
```

---

## 5. The Core Idea: Single Source of Truth

### `product.model.ts` (structure — never edited again after setup)
```ts
export interface Product {
  id: number;
  name: string;
  category: 'sweets' | 'snacks';
  subCategory: 'packaged' | 'jarred' | 'others';
  price: number;
  unit: string;        // e.g. "500g", "1 box", "250g jar"
  image: string;        // filename in assets/images/products/
  available: boolean;   // toggle true/false instead of deleting
  description?: string;
  tags?: string[];      // e.g. ['bestseller', 'new']
}
```

### `products.data.ts` (⭐ the ONLY file you touch daily)
```ts
import { Product } from '../core/models/product.model';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Kaju Katli',
    category: 'sweets',
    subCategory: 'packaged',
    price: 550,
    unit: '500g box',
    image: 'kaju-katli.jpg',
    available: true,
    tags: ['bestseller']
  },
  {
    id: 2,
    name: 'Homemade Pickle Mix',
    category: 'snacks',
    subCategory: 'jarred',
    price: 180,
    unit: '400g jar',
    image: 'pickle-mix.jpg',
    available: true
  }
  // 👉 To ADD a product: copy a block, change values, increment id
  // 👉 To REMOVE: delete the block (or set available: false to hide temporarily)
  // 👉 To CHANGE PRICE: edit the `price` field only
];
```

**This is the entire "database."** Add/edit/remove a product = edit this array = save = `git push` = auto-redeployed in ~60 seconds.

---

## 6. UI / UX & Animation Plan (Modern Sweets-Shop Feel)

| Area | Design Idea |
|---|---|
| Theme | Warm palette — saffron/marigold orange, deep maroon, cream background, gold accents (festive Indian sweets-shop feel) |
| Typography | Rounded modern font for headings (e.g. Poppins), clean sans-serif for body |
| Dashboard | Full-width hero banner with your shop name/logo, subtle floating sweet icons (laddu, jar) drifting in background |
| Catalog Tabs | Pill-shaped animated tabs (Sweets/Snacks) with sliding underline indicator |
| Filter Chips | Packaged / Jarred / Others — chip buttons that scale + change color on select |
| Product Cards | Rounded cards, soft shadow, image zoom-in on hover, price badge, "Add-on" ribbon for bestsellers |
| Card Entrance | Staggered fade-up animation as cards load (Angular `@angular/animations` stagger) |
| Product Modal | Click card → smooth scale/fade modal with bigger image + details |
| Empty State | If a sub-category has 0 products, show a cute "Nothing here yet 🍯" animated message instead of blank screen |
| Mobile-first | Since you'll show this on your phone in-shop, layout is designed mobile-first, then scales up |
| Micro-interactions | Button press ripple, smooth category switch transition (fade/slide), scroll-reveal on dashboard stats |

---

## 7. Step-by-Step Build Plan

**Phase 1 — Project Setup**
1. Create Angular project (`ng new sweets-catalog`)
2. Set up folder structure above
3. Configure global theme in `styles.css` (colors, fonts as CSS variables)

**Phase 2 — Data Layer**
4. Create `product.model.ts`
5. Create `products.data.ts` with 4–5 sample products (your real ones)

**Phase 3 — Components**
6. Build `product-card` component (reusable card)
7. Build `catalog` component (tabs + filter chips + grid, reads from `products.data.ts`)
8. Build `dashboard` component (hero + stats + CTA)
9. Build `product-modal` component (detail popup)
10. Wire up routing (`app.routes.ts`) — Dashboard `/` and Catalog `/catalog`

**Phase 4 — Styling & Animations**
11. Apply theme + responsive layout (mobile-first)
12. Add Angular animations (stagger card entrance, tab transitions, modal fade)

**Phase 5 — Deployment**
13. Push code to GitHub
14. Connect repo to **Netlify** or **Vercel** (free) → auto-build & deploy
15. Get a permanent free link (e.g. `yourshop.netlify.app`) — this is what you show in shops

**Phase 6 — Your Ongoing Workflow (after launch)**
16. To update: edit `products.data.ts` → add photo to `assets/images/products/` (if new) → `git commit` → `git push` → site auto-updates in ~1 min. No rebuild commands needed if using Netlify/Vercel Git integration.

---

## 8. Free Deployment Options (Recommended: Netlify)

| Platform | Free Tier | Notes |
|---|---|---|
| **Netlify** ✅ recommended | Yes | Drag-drop OR GitHub auto-deploy, custom subdomain, HTTPS free |
| **Vercel** | Yes | Same as above, great for Angular too |
| **GitHub Pages** | Yes | Free but slightly more manual config for Angular routing |
| **Firebase Hosting** | Yes | Good if you later want to add a backend/DB |

---

## 9. Future-Proofing (Optional, not needed now)

If your business grows and you want customers to browse online (not just you showing it in-shop), these can be added later **without breaking this architecture**:
- WhatsApp "Enquire" button per product
- Simple search bar
- Admin panel (would then need backend + DB — Spring Boot/.NET + SQL, per your stack)
- Multi-language (Hindi/English toggle)

None of these are needed for your current use case — keeping it lean as requested.

---

## 10. Next Step

Once you confirm this plan, We will start with **Phase 1: Project Setup**, and I'll give you the exact commands and first files to create.

*(Reply with your shop name, logo if any, and 4–5 sample products with prices — sweets & snacks mixed — so we can build the real `products.data.ts` from day one.)*
