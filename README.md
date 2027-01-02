# Tattvavedam website

A responsive, static website for Tattvavedam Consulting Pvt. Ltd. No build tools, database or paid hosting are required to preview it.

## What's included

- `index.html` — homepage, service catalogue, approach, FAQs and consultation enquiry
- `styles.css` — responsive layout, colour palette and CSS illustration
- `config.js` — official WhatsApp and email settings
- `assets/tattvavedam-logo.webp` — official supplied logo
- `script.js` — mobile menu, service selection and enquiry preparation
- `privacy.html` and `terms.html` — draft website notices
- `.nojekyll` — tells GitHub Pages to publish files as they are

## Preview locally

Extract the ZIP. Open `index.html` in a browser. For a local web server, open a terminal in the extracted folder and run:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000`.

## Publish using GitHub Pages

1. Sign in to GitHub.
2. Create a new **public** repository named `tattvavedam-website`.
3. Open the repository and choose **Add file → Upload files** (or the uploading-files link in an empty repository).
4. Upload the contents of this extracted folder, including the HTML, CSS, JavaScript and optional .nojekyll file, **not the ZIP itself**. Files should sit in the repository root.
5. Commit the files to the `main` branch.
6. In **Settings → Pages**, select **Deploy from a branch**, then choose `main` and `/ (root)`. Save.
7. Once deployment completes, GitHub Pages will provide your site's URL. A typical URL is `https://YOUR-GITHUB-USERNAME.github.io/tattvavedam-website/`.

GitHub's interface and plan eligibility may change. Check your repository's Pages settings if options differ. This template is not yet published.

## Before publishing

1. The official WhatsApp number (+91 92780 82236), email (vedamtattva@gmail.com), office address and social links have been added. Verify these before publishing. The form supports both WhatsApp and email; it never sends messages automatically.
2. The supplied official logo has been added to the homepage, policy pages and browser icon.
3. Verify the business name, consultant details, service descriptions and all claims.
4. Finalize service fees, booking availability, cancellation/refund terms, and privacy practices. The legal notice pages are templates, not a reviewed legal policy.
5. Test the enquiry flow using the real contact details on a mobile phone. There is no CRM, payment gateway, booking calendar, server database or automatic submission in this static starter version.
6. Remove the noindex meta tags from the two policy pages if you wish those finalized documents to appear in search engines.

## Editing

Open `index.html` to change headings, service content and copy. Edit the colour variables at the top of `styles.css` to update the visual identity. Keep all file references relative so they work on a GitHub Pages project URL. Upload the assets folder as well as the root files; otherwise the supplied logo will not display. If contact details change, update both config.js and the direct contact links in index.html.

The design uses local CSS, browser-native fonts and no external image services or web trackers. The floor plan is a conceptual illustration, not a real property plan.

**Security:** Never store passwords, API keys, customer records or confidential information in the public repository.

## Shuddhi-to-Siddhi service extension

- `services.html`: concern-based service hub and existing consultation categories.
- `phase-*.html`: five standalone phase landing pages.
- Nine domain pages covering residential, commercial, industrial, institutional, Astro-Vastu, Prakriti, Devata & Marma, property/construction and financial/life concerns.
- `catalogue.html`: 49 proposed packages, static HTML with accessible search and phase-filter enhancement.
- `services.css`: monochrome styles complementing the original responsive design.
- `catalogue.js`: local filtering without analytics or a backend.

All new package concepts are proposed. The existing six categories continue to accept consultation **requests**, not confirmed appointments. Before enabling paid/confirmed booking, approve individual package scopes, prices, capacity, cancellation/refund and privacy terms. Do not publish guarantees or unverified experience metrics. No trademark claim or new personal/contact data has been added. Pages use relative links for GitHub Pages project hosting.

Enquiry CTAs preselect an existing category where appropriate and pass an optional advisory reference into the existing client-side form. The customer reviews the draft and sends it themselves via WhatsApp or email. No automatic message, payment, CRM or calendar booking is added.



## Visual service upgrade

The home page and service hub use original AI-generated illustrative concept photographs, stored locally as optimized WebP files under `assets/visuals/`. The photographs are not client projects, testimonials, or evidence of outcomes. Existing phase/domain pages use matching imagery, and all Know More links open the existing detail pages. `visuals.css` contains the additive responsive styles. The conceptual blueprint is retained in an expandable section on the homepage. The 49-package proposed catalogue, existing enquiry workflow and business details are unchanged.
