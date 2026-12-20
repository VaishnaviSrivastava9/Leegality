# — Leegality Frontend Engineer Assessment

A responsive product listing and product detail application built with React, Vite, React Router and the DummyJSON Products API.

## Features

- Product listing with image, title, price, brand, category and rating.
- Dynamic categories from `/products/categories`.
- Combined category, min/max price, multi-brand and text-search filtering.
- Client-side pagination (12 products per page) that resets when filters change.
- Product detail route at `/product/:id`, fetched from the API.
- Preserves listing filters in URL query parameters and returns to the previous filtered listing from the detail page.
- Loading, empty and error states; responsive layout.

## Setup

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

Create a production build with:

```bash
npm run build
npm run preview
```

## API endpoints

- `GET https://dummyjson.com/products?limit=0`
- `GET https://dummyjson.com/products/categories`
- `GET https://dummyjson.com/products/:id`

## Architectural decisions

- `src/api/products.js` centralizes HTTP requests so page components do not contain endpoint details.
- `ProductsContext` fetches the product catalogue and category list once and exposes loading/error state and derived unique brands.
- Listing filters are encoded in URL query parameters. This makes filtered listing states shareable and allows the detail page's Back action to restore the exact listing URL.
- Filtering and pagination are client-side after loading the complete catalogue. This ensures category, price and brand filters combine consistently and the brand list is based on all fetched products.
- The detail page fetches an individual product by ID, rather than relying on the listing page's in-memory data.
- Reusable UI is separated into `Header`, `FilterSidebar`, `ProductCard` and `LoadingState` components.

## Assumptions

- Currency is displayed as USD because DummyJSON product prices are provided as numeric demo values and the assessment does not specify a currency conversion.
- Brand filtering is multi-select. Products without a brand are not included in the brand checklist but remain visible when no brand filter is selected.
- Price boundaries are inclusive.
- Search is included as a small usability enhancement; the required filters remain category, price range and brand.
- Product data is demonstration data from DummyJSON, not a real checkout or inventory system.

## Improvements with more time

- Add automated tests for combined filters, pagination boundaries and route-state restoration.
- Add debounced search and server-side pagination/filtering if the API supports the required query semantics.
- Add product image gallery controls, sorting, accessibility review and skeleton loading cards.
- Add retry/backoff, request cancellation and a more detailed API error experience.
- Add CI checks and deploy the production build to Vercel or Netlify.

## Project structure

```text
src/
  api/products.js
  components/
    FilterSidebar.jsx
    Header.jsx
    LoadingState.jsx
    ProductCard.jsx
  context/ProductsContext.jsx
  pages/
    ListingPage.jsx
    ProductDetailPage.jsx
  styles/global.css
  App.jsx
  main.jsx
```
