# Uma Telugu Tech Store

Live page: https://bumamaheshwara.github.io/uma-telugu-tech/store/

## Easiest: your private edit page
Open https://bumamaheshwara.github.io/uma-telugu-tech/store/umasmikin.html, connect your GitHub key once
(instructions are on the page), then add products with photo, links, prices, card offers and coupons.
Only someone with your GitHub key can save changes.

## Or edit by hand on github.com
1. Upload the product photo into `store/img/` (Add file → Upload files), e.g. `mac-mini.jpg`.
2. Open `store/products.json`, click the pencil (Edit).
3. Copy one product block `{ ... }`, paste it after a comma, and change the values:
   - `title`, `cat` (category), `note` (one line)
   - `img`: `"img/mac-mini.jpg"`
   - `amazon` + `amazonPrice`, `flipkart` (ExtraPe link) + `flipkartPrice` — numbers without ₹ or commas, or `null`
   - `mrp`: original price for the "% off" tag, or `null`
   - `offers`: card offers, e.g. `["10% off with HDFC cards", "No-cost EMI"]`
   - `coupon` and `couponNote`: e.g. `"UMA500"` and `"Amazon only"`
   - `video`: your YouTube review link
   - `pick`: order (1 shows first), `hidden`: `true` to hide
4. Commit changes. The page updates in about a minute.
