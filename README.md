# FIFASH Fashion UI

A responsive multi-page fashion storefront built with plain HTML, CSS, and JavaScript.

## Features

- Responsive navigation bar with mobile menu
- Hero section with CTA buttons and highlights
- Product listing with search and price filter
- Add to cart and wishlist
- Login/logout flow (localStorage based)
- Checkout page with order placement
- Order confirmation page

## Pages

- `index.html` - Home page, hero, products, search/filter
- `login.html` - Login page
- `wishlist.html` - Wishlist page
- `checkout.html` - Checkout form and cart summary
- `order.html` - Order confirmation

## Project Structure

```text
fashion.ui/
  index.html
  login.html
  wishlist.html
  checkout.html
  order.html
  style.css
  script.js
  images/
```

## How To Run

1. Open the folder in VS Code.
2. Open `index.html` in a browser.
3. Recommended: use Live Server extension and run `index.html` for smooth navigation.

No build tools or dependencies are required.

## Main Logic (`script.js`)

- Product filtering: text + price filter
- Cart operations: add/remove + cart badge updates
- Wishlist operations: add/remove with duplicate prevention
- Login state: redirect and auth link update
- Checkout guard: redirects unauthenticated users to login
- Order flow: saves `lastOrder` and appends to `orders`

## Local Storage Keys

- `isLoggedIn`
- `username`
- `wishlist`
- `cart`
- `orders`
- `lastOrder`

## Customization

- Update products in `index.html` (name, price, image)
- Update styles in `style.css`
- Update behavior in `script.js`

## Notes

- This project currently uses client-side state only (no backend/database).
- Clearing browser storage will reset login, cart, wishlist, and orders.
