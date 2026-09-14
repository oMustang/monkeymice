# Marmoset / monkeymice.net

Marmoset is a custom-coded static storefront for a sub-26g fingertip mouse launching at $99.

## Current site
- `index.html` — sparse launch hero and product story
- `product.html` — product details, specs and Shopify Buy Button placeholder
- `faq.html` — shipping, returns, issue coverage and hardware FAQ
- `support.html` — Discord/email support placeholders and policies
- `socials.html` — social links and Shopify-ready launch-list placeholder
- `styles.css` — responsive dark/minimal visual system
- `site.js` — mobile nav, checkout placeholder and signup interaction

## Product brief
- Sub 26 g
- $99 launch price
- PAW3950 sensor
- Nordic nRF52840 MCU
- Up to 4000 Hz polling
- 100–26000 DPI in 50 DPI steps
- Huano Ice Berry Pink Dot switches
- F-Switch E10 Flagship scroll wheel
- Free US shipping
- International shipping at consumer cost
- 7-day full-refund, no-questions-asked returns
- 30-day issue troubleshooting; if unresolved, free replacement or full refund

## Shopify
The presentation layer is custom-coded. Shopify should own product/cart/checkout once the store exists. Replace the Buy Button placeholder with Shopify's generated embed and connect the launch form to Shopify's customer marketing list.

## Cloudflare
This repository is intended to be deployed as a static site with `index.html` at the repository root. Connect Cloudflare Pages to the `main` branch; no build command is required.

## Assets
The site currently references product renders under `assets/`. Add the final Marmoset product images there when available.
