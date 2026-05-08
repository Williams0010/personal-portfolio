# Personal portfolio (static)

One-page portfolio built with HTML, CSS, and a small amount of JavaScript.

## Customize

1. Open `index.html` and replace:
   - **Your Name** (title, logo, hero, footer)
   - Tagline and **About** copy
   - **Skills** list
   - **Projects** (titles, descriptions, links)
   - **Contact** email and social URLs
2. Update Open Graph meta tags (especially `og:url` and `og:image`).
3. Optional: add `assets/profile.jpg` and an `assets/og-image.png` (1200×630px works well for social previews).

## Run locally

Open `index.html` in your browser, or use any static server, for example:

```bash
npx serve .
```

## Deploy on GitHub Pages

1. Create a new repository on GitHub and push this folder (or connect an existing repo).
2. In the repo on GitHub: **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose branch **main** (or **master**) and folder **/ (root)**, then save.
5. After a minute, your site will be at `https://<username>.github.io/<repo>/`.

If your site is not at the root of the domain, set `og:url` in `index.html` to match the real public URL.

## Files

| File        | Purpose                          |
|------------|-----------------------------------|
| `index.html` | Structure and content            |
| `styles.css` | Layout, theme, responsive rules |
| `script.js`  | Mobile nav, year, scroll hint    |
