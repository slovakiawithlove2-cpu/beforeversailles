# beforeversailles.com

Website for **Before Versailles**, a new historical musical by Geoff Hill.
Plain HTML, CSS and a little JavaScript. No build step: open `index.html` in a browser to preview.

## Files
- `index.html`: the whole one-page site
- `css/styles.css`: styles (colours and fonts are at the top)
- `js/main.js`: mobile menu, image lightbox, scroll effects
- `images/`: logo, photos and Act One storyboard images
- `logo-options/`: logo mock-ups for discussion (not uploaded to the live site)

## Placeholders to fill in later
Search `index.html` for `PLACEHOLDER`:
- the crowdfunding link (the "Campaign coming soon" button)
- an audio player for "Be Careful, My Love", once a demo exists

## Publishing
Every push to `main` uploads the site to the WebHouse hosting over FTP
(`.github/workflows/deploy.yml`). Before the first run, add these repository secrets:
`FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` and `FTP_DIR` (the folder that serves
beforeversailles.com, ending in `/`). The deploy only touches files inside `FTP_DIR`
and never wipes the folder. Safest: use an FTP account limited to that one folder.
