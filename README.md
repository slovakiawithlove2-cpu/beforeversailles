# beforeversailles.com

Website for **Before Versailles**, a new historical musical by Geoff Hill.
Plain HTML, CSS and a little JavaScript. No build step: open `index.html` in a browser to preview.

## Files
- `index.html`: the whole one-page site
- `copyright.html`: Copyright & Intellectual Property page (linked from the footer)
- `robots.txt`, `sitemap.xml`: search engines welcome; AI-training crawlers opted out
- `css/styles.css`: styles (colours and fonts are at the top)
- `js/main.js`: mobile menu, image lightbox, scroll effects
- `images/`: logo, photos and Act One storyboard images

## Placeholders to fill in later
Search `index.html` for `PLACEHOLDER`:
- the crowdfunding link (the "Campaign coming soon" button)
- an audio player for "Be Careful, My Love", once a demo exists

## Publishing
The site is served by **GitHub Pages** from the `main` branch, with free HTTPS.
Every push to `main` goes live within a minute or two.

One-time setup:
1. Repo **Settings → Pages**: Source "Deploy from a branch", branch `main`, folder `/ (root)`.
   Custom domain `beforeversailles.com` (already in the `CNAME` file), then tick **Enforce HTTPS**.
2. DNS for beforeversailles.com (WebHouse SETUP panel):
   - four `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - one `CNAME` record for `www`: slovakiawithlove2-cpu.github.io
   - remove any old `A`/`AAAA` records for `@` and `www` that point at the WebHouse server

## Keep private material out of this repo
This repo is public and every file in it is served on the website. Never commit scripts, full lyrics, recordings, contracts or the IP register here.
