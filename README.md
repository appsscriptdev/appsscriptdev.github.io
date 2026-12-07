# Tyler (`@appsscriptdev`) — Portfolio, PlugitLive & MIDI Auditor

Zero-cost, SEO-optimized personal projects website built in pure HTML, Vanilla CSS, and Vanilla JS, styled after **PlugitLive**'s Charcoal (`#14171c`) & Electric Blue (`#38bdf8`) UI (`LookAndFeel.h`), with integrated **Cash App (`$tylerneedsdollars`)** support.

## Project Structure

```text
appsscriptdev.github.io/
├── .nojekyll                      # Disable Jekyll on GitHub Pages
├── 404.html                       # Branded 404 fallback page
├── DEPLOY_AND_SEO_GUIDE.md        # $0 GitHub Pages + Google Search Console launch checklist
├── README.md
├── googlecb853542ddd6f852.html    # Google Search Console HTML verification file
├── index.html                     # Main portfolio + interactive PlugitLive rack demo
├── midi-auditor/
│   └── index.html                 # Dedicated SEO product page for MIDI Auditor v1.0.0
├── plugitlive/
│   └── index.html                 # Dedicated SEO product page for PlugitLive v0.2.0
├── robots.txt
├── site.webmanifest
├── sitemap.xml
└── assets/
    ├── css/styles.css
    ├── img/
    │   ├── apple-touch-icon.png
    │   ├── cashapp-qr.svg         # Verified QR code for https://cash.app/$tylerneedsdollars
    │   ├── favicon.svg
    │   ├── icon-192.png
    │   ├── icon-512.png
    │   ├── midi-auditor-og.png
    │   ├── og-card.png
    │   └── plugitlive-og.png
    └── js/
        ├── main.js
        └── projects-data.js
```

## Preview Locally

```bash
python3 -m http.server 8000
# Open http://localhost:8000/
```

## Adding Future Projects

1. Create a folder for the project (e.g. `easy-control-edit/index.html`) with unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph tags, and JSON-LD `SoftwareApplication` schema.
2. Add a static project card in `index.html` under `#projects` and optionally add an entry to `assets/js/projects-data.js`.
3. Add the new canonical URL to `sitemap.xml` and resubmit `sitemap.xml` in Google Search Console.

## Launch & Google Indexing

Follow [DEPLOY_AND_SEO_GUIDE.md](./DEPLOY_AND_SEO_GUIDE.md) to publish on `https://appsscriptdev.github.io` for `$0` and submit directly to Google Search Console.
