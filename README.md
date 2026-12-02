# Zine website

A static site for showing off TTRPG zines and letting people download them. No build step and nothing to install: it's plain HTML, CSS and JavaScript, so GitHub Pages can serve it as-is.

## What's in here

```
index.html        the page
css/style.css     all the styling (colours are at the top)
js/zines.js       ← YOUR CONTENT: site text + list of zines
js/app.js         renders everything (no need to edit)
covers/           cover images
files/            the PDFs people download
favicon.svg       browser tab icon
.nojekyll         tells GitHub Pages to serve files as-is
```

## Adding a zine

1. Put the PDF in `files/`, e.g. `files/my-zine.pdf`.
2. Put a cover image in `covers/`, e.g. `covers/my-zine.jpg`. Portrait A5 proportions (roughly 1:1.41) look best. Around 600×850px is plenty.
3. Open `js/zines.js`, copy one of the `{ ... },` blocks inside `window.ZINES = [ ... ]`, and change the values.

Only `slug`, `title`, `cover` and `file` are required. Any other field you leave out just won't appear.

Every zine gets its own shareable link: `https://YOURNAME.github.io/REPO/#zine/my-zine`.

Use lowercase file names with no spaces (`my-zine.pdf`, not `My Zine.pdf`). GitHub Pages is case-sensitive.

## Hosting the PDF on Google Drive, Dropbox, etc.

You don't have to keep the PDF in `files/`. `file` and `printFile` also accept a web link:

```js
file: "https://drive.google.com/file/d/1AbCdEfGhIjKlMnOp/view?usp=sharing",
```

**Google Drive:** right-click the PDF → Share → under "General access" choose **Anyone with the link** → Copy link. Paste that link as-is. The site changes it to a direct-download link for you.

**Dropbox:** Share → Copy link, paste as-is (the site switches `dl=0` to `dl=1`).

**Anything else** (OneDrive, itch.io, your own server): paste whatever link starts the download or shows the file. Cloud links open in a new tab.

Things to know:
- If the file isn't shared publicly, visitors hit a sign-in or "request access" page. Test the link in a private/incognito window.
- Google Drive shows a "can't scan for viruses" page before files over about 100 MB. The download still works, it's just an extra click.
- Keep cover images in `covers/`. Images served from Drive often fail to load on other websites.

## Changing the site text

The top of `js/zines.js` has `window.SITE`: title, tagline, the About paragraphs, and links (itch.io, social media, etc.).

To change colours or fonts, edit the variables at the top of `css/style.css`.

## Delete the samples

The three sample zines and their placeholder PDFs are there to show how it works. Delete these once you've added your own:

- `covers/drowned-abbey.svg`, `covers/road-weather.svg`, `covers/tavern-rumours.svg`
- everything in `files/`
- their entries in `js/zines.js`

## Previewing locally

You can double-click `index.html` and it will work. To preview it exactly as GitHub will serve it, run this from the folder and open http://localhost:8123:

```bash
python3 -m http.server 8123
```

## Publishing on GitHub Pages

1. Create a new **public** repository on GitHub (e.g. `zines`). Don't add a README.
2. From this folder:

   ```bash
   git init
   git add .
   git commit -m "First version of zine site"
   git branch -M main
   git remote add origin https://github.com/YOURNAME/zines.git
   git push -u origin main
   ```

3. On GitHub, go to the repository's **Settings → Pages**. Under "Build and deployment", set **Source** to "Deploy from a branch", pick **main** and **/ (root)**, and save.
4. After a minute or two the site is live at `https://YOURNAME.github.io/zines/`.

To update it later, edit the files, then:

```bash
git add .
git commit -m "Add new zine"
git push
```

If you name the repository `YOURNAME.github.io`, the site lives at `https://YOURNAME.github.io/` with no folder on the end.

### File size limits

GitHub rejects single files over 100 MB and warns above 50 MB. Repositories should stay under about 1 GB. Most zine PDFs are well under this. If one is huge, compress it, or host it on itch.io and link to it with `extraLinks`.
