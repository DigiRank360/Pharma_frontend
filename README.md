# Royal African Pharma frontend

React and Vite storefront prototype. Products are illustrative; account, checkout, prescription uploads, and business enquiries are not connected to a backend. Checkout uses sample details held only in React memory; do not enter real personal or payment information.

## Development

```bash
npm install
npm run dev
npm run build
npm run lint
npm test
```

## Structure

- `src/pages/`: page composition.
- `src/components/`: reusable UI, grouped by feature and layout.
- `src/hooks/`: storefront state and interaction logic.
- `src/data/`: illustrative catalogue data (replace with an API when available).
- `src/utils/`: shared, independently testable catalogue logic.
- `src/index.css`: global styles and Tailwind v4 `@theme` brand color tokens.
- `src/App.css`: storefront styling.
- `src/App.jsx`: application entry and page selection.

Vite's `@` alias points to `src`. Brand colors live in CSS rather than Vite configuration so they work in both CSS and Tailwind utilities, such as `bg-brand-forest` and `text-brand-gold`.

The storefront uses client-side routes for `/login`, `/signup`, `/categories`, `/catalogue`, `/products/:id`, `/resources`, `/services/wholesale`, `/services/regulatory`, `/prescriptions`, and the `/checkout` steps. Service enquiry forms are previews and do not send data. Production hosting must serve `index.html` for these routes on direct visits and refreshes. The home banner uses externally hosted images and pauses automatic rotation when reduced motion is requested.
