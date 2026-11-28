# Daily Dose of Demotivation — store

Static one-page store for **The Anti-Hustle Bundle** (guide + 2027 calendar).

- `index.html` — landing page · `thanks/` — post-purchase page · `privacy/` — privacy policy (also used as the Meta app privacy-policy URL; data deletion at `privacy/#data-deletion`) · `terms/` — terms & refunds
- `links/` — on-brand link-in-bio page for Instagram, YouTube and Facebook bios.
- `free/` — free lead magnet landing page and the Permission Slip to Quit PDF. **Paid files are never stored in this repo**; Dodo Payments delivers them.
- Checkout links live in `assets/config.js` (`CHECKOUT_USD`, `CHECKOUT_INR`). Until set, buy buttons show a "checkout opens soon" note.
- India visitors (time zone Asia/Kolkata or `-IN` browser locale) see the INR price and INR checkout link.

Hosting: GitHub Pages (main branch, root). Works as-is on Cloudflare Pages (no build step, output dir `/`).
