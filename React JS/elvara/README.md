# ÉLVARA — The Art of Understated Luxury

A minimalist luxury fashion storefront built with **React 19** and **Vite 8**. ÉLVARA showcases curated menswear, womenswear, leather accessories, and Italian-inspired footwear with interactive category filtering, live search, a shopping bag drawer, and a wishlist drawer.

## Features

- **Editorial Storefront Layout**: Dismissible announcement bar, sticky header with smooth scroll navigation, multi-slide hero banner, category showcase, featured collection banner, brand story section, newsletter signup, and footer.
- **Category Filtering & Live Search**: Filter the product catalog across `All`, `Men`, `Women`, `Accessories`, and `Footwear`, or search dynamically by product name and category.
- **Shopping Bag Drawer**: Add items to the bag, increment/decrement quantities, remove individual items, or clear the bag with live badge counts and toast notifications.
- **Wishlist Drawer**: Save and manage favorite products via a custom `useWishlist` hook, and move items directly from the wishlist to the shopping bag.
- **INR Currency Formatting**: Prices are formatted using `Intl.NumberFormat('en-IN')` in Indian Rupees (₹).
- **Accessible & Responsive Design**: Keyboard `Escape` handling to close overlays, body scroll locking for drawers and mobile menus, `aria-live` status toasts, and responsive CSS across breakpoints.
- **Typography**: Styled with `Playfair Display` and `DM Sans` from Google Fonts and icons from `lucide-react`.

## Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vite.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Modular vanilla CSS (`variables.css`, `global.css`, `components.css`, `responsive.css`)
- **Linting**: [ESLint 10](https://eslint.org/) with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`

## Project Structure

```text
elvara/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── hero-1.jpg
│   │       └── product-tote.jpg
│   ├── components/
│   │   ├── AnnouncementBar.jsx
│   │   ├── BrandStory.jsx
│   │   ├── CartDrawer.jsx
│   │   ├── CategoryCard.jsx
│   │   ├── CategorySection.jsx
│   │   ├── CollectionBanner.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Newsletter.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   └── WishlistDrawer.jsx
│   ├── data/
│   │   └── products.js       # Catalog, categories, hero slides & editorial data
│   ├── hooks/
│   │   └── useWishlist.js    # Custom hook for wishlist state management
│   ├── styles/
│   │   ├── components.css
│   │   ├── global.css
│   │   ├── responsive.css
│   │   └── variables.css
│   ├── App.jsx
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- **Node.js** (v18 or later recommended)
- **npm**

### Installation

```bash
cd "React JS/elvara"
npm install
```

### Development

Start the local development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

### Build & Preview

Create a production build in `dist/` and preview it locally:

```bash
npm run build
npm run preview
```

### Linting

Run ESLint across the project:

```bash
npm run lint
```

## Available Scripts

| Script            | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Starts the Vite development server       |
| `npm run build`   | Bundles the app for production           |
| `npm run preview` | Locally previews the production build    |
| `npm run lint`    | Runs ESLint to check for code issues     |

## Notes

- Product catalog, editorial copy, navigation links, and media references live in [src/data/products.js](src/data/products.js).
- Shopping bag and wishlist state are stored in client-side React state (no backend or persistence layer is currently configured).
- Some hero, category, and product images are loaded from external Unsplash and Pexels URLs and require an internet connection to display.
