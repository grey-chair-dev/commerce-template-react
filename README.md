# Local Commerce Template

A React storefront you can rebrand: catalog, cart, checkout, accounts and order tracking.

<p align="center"><img src="docs/screenshot.png" width="760" alt="Storefront home page running in mock mode"></p>

## Run it

You need Node.js 20.19 or newer.

```bash
git clone https://github.com/grey-chair-dev/commerce-template-react.git
cd commerce-template-react
npm install
npm run dev
```

Open <http://localhost:5173>. With no env file it runs in mock mode with sample data, shown in the screenshot. To connect real data and sign-in, copy `.env.example` to `.env.local`.

## Switch features

| Command | Does |
|---|---|
| `npm run mock:add` / `mock:delete` | Turn sample data on or off |
| `npm run wishlist:add` / `wishlist:delete` | Wishlist |
| `npm run order-tracking:add` / `order-tracking:delete` | Order tracking |
| `npm run maintenance:add` / `maintenance:delete` | Maintenance page |
| `npm run checkout:pickup` / `checkout:delivery` / `checkout:both` | Checkout mode |

Built with React, TypeScript, Vite, Tailwind CSS and Neon Auth.

## More

[docs/reference.md](docs/reference.md) has the longer notes from the previous README.
