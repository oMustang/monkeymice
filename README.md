# Marmoset / monkeymice.net

Custom-coded static storefront for a sub-26g fingertip mouse launching at $99.

The current direction is intentionally sparse: an empty home hero reserved for a future interactive 3D render, restrained typography, hairline dividers, and component-level accordion details.

## Pages

- `index.html` — blank interactive hero reservation and minimal product story
- Header product dropdown — product selection without a separate catalog page
- `product.html` — product gallery, component accordions, and Shopify Buy Button placeholder
- `account.html` — Shopify customer-list signup placeholder
- `cart.html` — empty/filled cart states and checkout placeholder
- `faq.html` — shipping, returns, issue coverage, and hardware FAQ
- `support.html` — Discord and email support placeholders
- `socials.html` — social placeholders and Shopify-ready launch form

## Deployment

Static site for Cloudflare Pages. Use `main` with no build command. Shopify should own the product, cart, checkout, and customer list once connected.
