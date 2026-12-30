# Daily Basket

Daily Basket is a responsive grocery storefront built with React, Vite, and React Router. The existing storefront now has dedicated page modules, shared shopping/authentication contexts, a categorized catalog, and persistent cart state.

## Pages and shopping
- Home with category browsing, featured picks, best sellers, trending products, offers, and recent additions.
- Catalog search, category filtering, and price/popularity sorting.
- Ten departments: vegetables, fruits, dairy, grocery and staples, snacks, beverages, bakery, meat and seafood, personal care, and household essentials.
- Product detail pages with descriptions, ratings, discounts, availability, and basket controls.
- Basket quantity controls, item removal, subtotal, delivery threshold messaging, and localStorage persistence.
- Delivery address, order review, and a local demo order confirmation, plus demo registration, sign-in, and profile pages.

The storefront is frontend-only. Order confirmation is simulated locally and does not send a delivery request or process payment. Demo accounts are held in memory for the current browser session. Product cards use Unsplash category photography with emoji fallbacks.

## Project layout
- `src/pages/` contains the route pages; each department has a named page module.
- `src/components/` contains reusable navigation, product, search, cart, and layout components.
- `src/context/` contains cart, auth, and checkout state providers.
- `src/data/` contains the product and category catalog.
- `src/style.css` contains the responsive design system and storefront styles.

React Router uses `BrowserRouter`, nested routes, `Outlet`, links, `useNavigate`, and dynamic URL parameters.

## Run locally
1. Install Node.js (LTS) from https://nodejs.org/.
2. Open the `daily-basket` folder in VS Code.
3. Run these commands in the terminal:

```bash
npm install
npm run dev
```

4. Open the local URL shown in the terminal (usually http://localhost:5173).

No backend or database is required for the demo.
