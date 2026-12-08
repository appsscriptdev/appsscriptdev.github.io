# Tyler (`@appsscriptdev`) — Portfolio, PlugitLive, MIDI Auditor & Frequency Trainer

Zero-cost, SEO-optimized personal projects website built in pure HTML, Vanilla CSS, and Vanilla JS, styled after **PlugitLive**'s Charcoal (`#14171c`) & Electric Blue (`#38bdf8`) UI (`LookAndFeel.h`), with integrated **Cash App (`$tylerneedsdollars`)** support.

## Project Structure

```text
appsscriptdev.github.io/
├── .nojekyll                      # Disable Jekyll on GitHub Pages
├── 404.html                       # Branded 404 fallback page
├── DEPLOY_AND_SEO_GUIDE.md        # $0 GitHub Pages + Google Search Console launch checklist
├── README.md
├── frequency-trainer/
│   ├── index.html                 # Marketing & Support page for Frequency Trainer (iOS/macOS)
│   └── privacy/
│       └── index.html             # App Store Review Privacy Policy ("Data Not Collected")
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
    │   ├── frequency-trainer-icon.png
    │   ├── frequency-trainer-og.png
    │   ├── icon-192.png
    │   ├── icon-512.png
    │   ├── midi-auditor-og.png
    │   ├── og-card.png
    │   └── plugitlive-og.png
    └── js/
        ├── frequency-demo.js      # Interactive Web Audio demo on /frequency-trainer/
        ├── main.js
        └── projects-data.js
```

## Preview Locally

```bash
python3 -m http.server 8000
# Open http://localhost:8000/
```

## App Store Connect URLs for Frequency Trainer

- **Marketing URL**: `https://appsscriptdev.github.io/frequency-trainer/`
- **Support URL**: `https://appsscriptdev.github.io/frequency-trainer/#support`
- **Privacy Policy URL**: `https://appsscriptdev.github.io/frequency-trainer/privacy/`

## Launch & Google Indexing

Follow [DEPLOY_AND_SEO_GUIDE.md](./DEPLOY_AND_SEO_GUIDE.md) to publish on `https://appsscriptdev.github.io` for `$0` and submit directly to Google Search Console.
