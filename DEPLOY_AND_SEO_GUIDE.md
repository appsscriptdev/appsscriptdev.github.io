# $0 Launch & Google SEO Guide (`appsscriptdev.github.io`)

Follow these exact steps to put your site live on the internet for **$0**, get indexed by Google, and maximize organic search visibility.

---

## Step 1 — Publish Free on GitHub Pages (`$0`)

GitHub hosts static user sites named `<username>.github.io` completely free with automatic HTTPS.

1. Create a **public** repository on GitHub named exactly:
   `appsscriptdev.github.io`
2. Push this local repository to GitHub:
   ```bash
   git remote add origin https://github.com/appsscriptdev/appsscriptdev.github.io.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)`
   - Click **Save**
4. Ensure **Enforce HTTPS** is checked (it activates automatically within ~1–2 minutes).
5. Your live URL will be:
   `https://appsscriptdev.github.io/`
   and your PlugitLive product page will be:
   `https://appsscriptdev.github.io/plugitlive/`

---

## Step 2 — Get Indexed on Google (Google Search Console — `$0`)

Don't wait weeks for Google to stumble across your site—submit your sitemap directly.

1. Open [Google Search Console](https://search.google.com/search-console) and sign in with your Google account.
2. Click **Add property** → choose **URL prefix** (not Domain, since GitHub Pages owns `github.io`) and enter:
   `https://appsscriptdev.github.io`
3. Choose the **HTML tag** verification method. Google will give you a tag like:
   ```html
   <meta name="google-site-verification" content="YOUR_TOKEN_HERE">
   ```
4. Paste that `<meta>` line into the `<head>` of both:
   - `index.html` (there is already a commented placeholder right near line 11)
   - `plugitlive/index.html`
5. Commit and push to `main`, wait ~60 seconds for GitHub Pages to redeploy, and click **Verify** in Google Search Console.
6. In the left sidebar of Search Console, go to **Sitemaps**, enter `sitemap.xml`, and click **Submit**.
7. Use **URL Inspection** at the top of Search Console to manually inspect and click **Request Indexing** for both:
   - `https://appsscriptdev.github.io/`
   - `https://appsscriptdev.github.io/plugitlive/`

---

## Step 3 — Build Free Authority Backlinks (Highest SEO Impact)

Google ranks sites faster and higher when authoritative pages link to them. You already own high-authority GitHub pages—link them back to your new site!

1. **Set the Homepage URL on `appsscriptdev/PlugitLive`**:
   - Go to `https://github.com/appsscriptdev/PlugitLive` → click the gear icon next to **About**.
   - Set **Website** to: `https://appsscriptdev.github.io/plugitlive/`
   - Add relevant GitHub Topics (`coreaudio`, `apple-silicon`, `vst3`, `audiounit`, `live-audio`, `juce`, `macos`).
2. **Link from `PlugitLive/README.md` and Release Notes**:
   - Add a direct link at the top of `PlugitLive/README.md`:
     `Website & Interactive Demo: https://appsscriptdev.github.io/plugitlive/`
   - Add your Cash App link (`https://cash.app/$tylerneedsdollars`) in your GitHub `FUNDING.yml` (`custom: ["https://cash.app/$tylerneedsdollars"]`).
3. **Set Your GitHub Profile Website**:
   - Go to `https://github.com/settings/profile` and set **URL** to `https://appsscriptdev.github.io/`.

---

## Step 4 — Extra Free Discovery Channels

- **Bing Webmaster Tools (DuckDuckGo, Yahoo, Copilot)**:
  Go to [Bing Webmaster Tools](https://www.bing.com/webmasters) and use **Import from Google Search Console** (takes 2 clicks). Bing powers DuckDuckGo and Yahoo search results too.
- **Audio & Mac Communities (with Rich Previews Ready)**:
  Both `https://appsscriptdev.github.io/` and `https://appsscriptdev.github.io/plugitlive/` have custom `1200×630` Open Graph PNG cards (`og-card.png` and `plugitlive-og.png`) that automatically expand into clean studio previews on Discord, Reddit, Slack, iMessage, and X/Twitter.
  Consider sharing PlugitLive in:
  - `r/livesound`, `r/audioengineering`, `r/macapps`, `r/WeAreTheMusicMakers`
  - Gearspace / KVR Audio live plugin host threads
  - Hacker News (`Show HN: PlugitLive – Open-source AU/VST3 live plugin rack for Apple Silicon`)
