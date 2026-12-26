# AURELLE — Shopify Product Page Demo

A conversion-focused Shopify-style product page for a premium skincare D2C brand, built to showcase Shopify storefront development: variant pricing, a working cart drawer, bundle offers, trust badges, and custom Liquid sections for the Dawn theme.

> **Honest note:** AURELLE is a fictional brand and this is a **demo project**, not a live client store. No real orders are processed. It was built to demonstrate exactly the kind of product page I build for Shopify clients.

**Live demo:** https://sharvan10.github.io/shopify-demo/ *(enable GitHub Pages on this repo to activate)*

---

## What the demo shows

| Feature | Detail |
|---|---|
| Announcement bar + sticky header | Sale message, nav, cart with live item count |
| Product gallery | SVG product visual (zero image weight), thumbnail views with captions, discount + bestseller badges |
| Pricing | Sale price, compare-at price, % OFF badge, per-ml price — updates per variant |
| Variant selector | 30 ml / 50 ml / Pack of 3, each with its own price and savings |
| Bundle offer | "Buy 2 Get 1 FREE" block that adds the Pack of 3 in one click |
| Quantity + Add to Cart / Buy Now | With live price on the button |
| Cart drawer | Slide-in drawer: add/remove/change quantity, line savings, subtotal, shipping logic |
| Free-shipping progress bar | "Add ₹X more for FREE shipping" — a proven AOV booster |
| Sticky add-to-cart bar | Appears after scrolling past the buy buttons |
| Trust badges | COD, free shipping, 15-day returns, dermatologist tested (India D2C essentials) |
| WhatsApp order button | Pre-filled order message with selected variant + price |
| Pincode delivery check | Validates pincode, shows delivery estimate + COD availability |
| Benefits / How to use / Ingredients | Social-proof stats, ritual steps, ingredient cards |
| Reviews | Verified-buyer review cards with star ratings |
| FAQ accordion | Smooth animation, one open at a time |
| Fully responsive | Mobile-first layout, thumb-friendly sticky bar |

The static demo (`index.html` + `style.css` + `app.js`) runs anywhere — open `index.html` in a browser. Cart state, pricing and shipping rules are handled in clean, commented vanilla JS that mirrors how Shopify variant/cart logic behaves.

## Liquid sections (for real Shopify stores)

The `sections/` folder contains production-ready, Dawn-compatible Liquid sections with full schema, so store owners can edit everything in the theme editor — no code changes needed:

- **`sticky-add-to-cart.liquid`** — Fixed bottom bar with product image, live price, discount % and Add to Cart form. Appears after scrolling past the main buy buttons; colours and button text editable in the theme editor; sold-out state handled.
- **`faq-accordion.liquid`** — FAQ section where each question/answer is a block. Smooth accordion animation, accessible (`aria-expanded`), one answer open at a time.
- **`trust-badges.liquid`** — COD / shipping / returns / secure-payment badges as editable blocks with inline SVG icons (no image files, no app, no speed cost). Preset includes the 4 badges Indian D2C stores need most.

### Installing a section on a Dawn theme

1. Shopify admin → **Online Store → Themes → ⋯ → Edit code**
2. **Sections → Add a new section**, name it exactly as the file (e.g. `sticky-add-to-cart`)
3. Paste the file contents and **Save**
4. Open the **theme editor**, go to the product template, **Add section** and pick it
5. Adjust colours/text in the editor — done

## Tech

- HTML5, modern CSS (custom properties, grid, backdrop blur), vanilla JavaScript
- Shopify Liquid + JSON schema (Dawn / Online Store 2.0 compatible)
- No external images, fonts or libraries — fast by default

## About

Built by **Sharvan Kumar** — WordPress & Shopify Developer | Technical SEO | AI Chatbots & Automation.
GitHub: [@Sharvan10](https://github.com/Sharvan10)

Need a product page like this on your store, a custom section, or a full store setup? Message me on Upwork.
