# GMC Shopping Cart

Small React + TypeScript demo that models a shopping cart using simple OOP classes (Product, ShoppingCartItem, ShoppingCart). The UI lets you add/remove products, see running totals, and view a textual `displayItems()` output for the cart contents.

## Features
- Add or remove items; quantities aggregate automatically.
- Cart totals and item counts are derived from class methods (`getTotal`, `getTotalItems`).
- `displayItems()` returns human-readable cart lines; the UI renders them in a console-style panel.
- Immutable React state updates via cloning prevent accidental mutation.
- Responsive layout with styled product cards and a cart summary.

## Tech Stack
- React 19 + TypeScript
- Vite 8
- ESLint (TypeScript + React Hooks rules)

## Getting Started
Prerequisites: Node 18+ and npm.

```bash
npm install        # install dependencies
npm run dev        # start Vite dev server
npm run build      # type-check + production build
npm run preview    # serve the production build locally
npm run lint       # ESLint over the project
```

## Project Notes
- Core logic lives in `src/App.tsx` where the Product, ShoppingCartItem, and ShoppingCart classes are defined and used by the React component.
- Styling is in `src/App.css`; the layout is responsive down to mobile widths.
- Inventory is hard-coded for demonstration; replace the `inventory` array to experiment with other products.

## Development Tips
- When extending cart behavior (e.g., coupons, inventory checks), add methods to `ShoppingCart` and keep React state updates immutable by cloning before mutating.
- Use `displayItems()` for quick debugging or logging of cart state without touching the UI.
# gmc_shopping_cart
