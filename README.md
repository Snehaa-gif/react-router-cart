# ShopEasy: Add to Cart with React Router

A two-page shopping app built with **React**, **React Router** and **Tailwind CSS**. Products come from the [Fake Store API](https://fakestoreapi.com/).

**Live demo:** https://bucolic-twilight-8f83be.netlify.app/

## Features

**Products page (`/`)**
- Fetches all products from the Fake Store API, with a loading spinner and an error message if the request fails
- Each product shows its image, category, title, description and price
- Responsive grid: 1, 2, 3 or 4 columns depending on screen width
- "Add to Cart" adds the product; once it is in the cart the button becomes "Remove from Cart"

**Cart page (`/cart`)**
- Lists every item with its name, price and quantity
- **+ / −** buttons to change the quantity (it can't go below 1)
- Price for each item = price × quantity
- Order summary: total, **10% discount** and final price, updated instantly when anything changes
- "Remove from Cart" on every item, and a friendly empty-cart screen

**Everywhere**
- Navigation bar with links to both pages and a live item count
- The cart is shared through React Context and saved in `localStorage`, so it survives a refresh
- Unknown URLs show a 404 page

## Tech stack

- React 19 + Vite
- React Router (`BrowserRouter`, `Routes`, `NavLink`)
- Tailwind CSS v4
- JavaScript (Context API, hooks, Fetch API)

## Project structure

```
src/
├── main.jsx                 # Wraps the app in BrowserRouter and CartProvider
├── App.jsx                  # Layout + routes
├── context/CartContext.jsx  # Cart state: add, remove, quantity, totals, discount
├── pages/
│   ├── ProductsPage.jsx     # Fetches and shows products
│   ├── CartPage.jsx         # Cart items, quantity controls, order summary
│   └── NotFoundPage.jsx     # 404
└── components/
    ├── Navbar.jsx           # Links + cart count
    ├── ProductList.jsx      # Loading / error / product grid
    └── ProductCard.jsx      # One product with Add / Remove button
public/_redirects            # Lets Netlify serve /cart directly
```

## How the totals work

All money is calculated in whole cents, so the numbers always add up:

```
item price   = price × quantity
total        = sum of all item prices
discount     = 10% of total
final price  = total − discount
```

## Run locally

```bash
git clone https://github.com/Snehaa-gif/react-router-cart.git
cd react-router-cart
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```
