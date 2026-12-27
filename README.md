# VELORA CLOTHING — WEBSITE

This is the VELORA static website plus Cloudflare Pages Functions for customer reviews.

## Files
- `index.html`, `styles.css`, `script.js`: website.
- `products.js`: product catalogue.
- `functions/api/reviews.js`: public review submission and approved review feed.
- `functions/api/moderate.js`: private moderation API.
- `admin/reviews.html`: private review moderation screen.
- `schema.sql`: Cloudflare D1 database schema.

## Review system setup (required)
The review feature needs Cloudflare Pages Functions and a D1 database. The public website can still load without the database, but review submissions and review display will report that the service is not configured until these steps are complete.

1. In Cloudflare Dashboard, open **Workers & Pages** and select the Pages project connected to this GitHub repository.
2. Open **Storage & databases → D1 SQL Database** (or **D1**) and create a database, e.g. `velora-reviews`.
3. Open the new database's SQL Console and execute the complete contents of `schema.sql`.
4. Open the Pages project **Settings → Functions → D1 database bindings**. Add a binding:
   - Variable name: `VELORA_DB`
   - D1 database: `velora-reviews` (or the database name you chose)
5. In Pages project **Settings → Variables and Secrets**, add a production secret:
   - Name: `REVIEW_ADMIN_TOKEN`
   - Value: create a long, unique secret phrase. Do not put this value in GitHub or share it.
6. Save the settings and trigger a new deployment from GitHub so the Functions receive the binding and secret.
7. Visit `https://wearvelora.co.uk/admin/reviews.html`, enter the secret you created, and select **Load pending reviews**.

New reviews are always saved as `pending`. They do not appear publicly until you approve them. Approved reviews appear on the Reviews section. Keep the admin token private. If it is exposed, rotate it in Cloudflare immediately.

## Deployment
Keep the `functions` folder at the root of the Cloudflare Pages project, alongside `index.html`. Do not move it into a nested folder. If your GitHub repository currently contains the contents of `velora-clothing-site` at its root, upload all files and folders from this ZIP's `velora-clothing-site` folder into that repository, preserving the `functions` and `admin` folders.

If Cloudflare Pages uses a build output directory, it must point to the folder containing `index.html` and the `functions` directory. For a plain static HTML project, no build command is normally needed.

## Important content to confirm before publishing
- Replace the sample campaign/product photographs with genuine VELORA product photography.
- Replace the sample products and image paths in `products.js` with your real products.
- Add confirmed garment measurements to the size guide when you have them.
- Confirm delivery destinations, shipping costs, processing/dispatch estimates and the detailed returns procedure. The site currently asks customers to contact VELORA for these details and states that statutory rights are unaffected.
- The social gallery is a branded visual gallery using sample campaign imagery, not an automatically synchronised Instagram/Facebook feed. The buttons link to your official profiles.
- The contact form opens the visitor's email app; it does not send silently or store enquiries.

## Social links
- Instagram: https://www.instagram.com/wearvelora.co.uk/
- Facebook: https://www.facebook.com/wearvelora.co.uk
- Contact: veloraclothing.admin@gmail.com

## Privacy
The review system stores the reviewer's display name, selected product (if any), star rating, review text, status and submission date in Cloudflare D1. It does not ask for a reviewer's email address. Add an appropriate privacy notice before inviting customers to submit reviews.
