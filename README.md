# Ilias Ahmad, portfolio website

Live at https://iliasr479.github.io

## Add or change something

1. Open https://app.pagescms.org and sign in with GitHub.
2. Choose `iliasr479.github.io`.
3. Pick News, Publications, Projects, or any page on the left.
4. Press "Add an entry", or open one that is already there. Fill in the form and save.
5. Wait about two minutes, then refresh the website.

To change your CV, open "Your details" and choose a new PDF under "CV (PDF)". The CV page and the download button both use it.

## Good to know

- To take a project off the site without deleting it, open it and switch on "Hide this project".
- Projects in positions 1, 2 and 3 are the large ones on the home page.
- If a form has a mistake in it, the website keeps showing its last good version. The Actions tab on GitHub shows what went wrong.
- Everything in this repository is public, including the original of every picture you upload.
- Photos on the website have their hidden location data removed, but the original in this repository keeps it. Turn off location before taking a photo for the site, or send yourself a screenshot of it and upload that.

## For a developer

Astro static site. `npm ci`, then `npm run dev` to work on it, or `npm run build` to build into `dist/`. Needs Node 22.23.4 or newer. `src/data/cv.json` fills the Experience page, and `src/data/creative.json` the Creative work page. The district map in `src/data/bangladesh.json` comes from geoBoundaries (CC BY 4.0).
