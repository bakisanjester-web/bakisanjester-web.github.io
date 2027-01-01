# Jester Bakisan — GitHub Pages Portfolio

A static, responsive portfolio rebuilt from Jester Bakisan's existing Webflow portfolio, with an original warm-coral editorial layout inspired by the Dribbble reference. No dependency on Webflow's page builder, Framer, npm, or a build step.

## Preview locally

Open `index.html` in your browser. For a proper local HTTP preview, run `python -m http.server 8000` in this folder, then visit `http://localhost:8000`.

## Publish on GitHub Pages

1. Sign in at https://github.com.
2. Create a new **public** repository. For a personal site at `https://<username>.github.io/`, name it exactly `<username>.github.io`. For a project site, name it `portfolio` or any name you choose.
3. Extract the ZIP and upload the contents of this project, not the containing folder, directly to the repository root. Make sure `index.html`, `styles.css`, `app.js`, and `assets/` sit at the root.
4. Commit the files to the `main` branch.
5. In the repository, open **Settings → Pages → Build and deployment**.
6. Under **Source**, choose **Deploy from a branch**. Choose `main` and `/(root)`, then click **Save**.
7. Wait for publishing to complete. GitHub Pages will display your public site URL in Settings → Pages.

Official GitHub Pages documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Customize

- `index.html`: name, hero, about text, featured work links, contact details.
- `styles.css`: colors, spacing, typography, and mobile layout.
- `app.js`: Figma galleries, Photoshop and Canva collections, video project links, mobile navigation and image previews.
- `assets/`: locally optimized copies of your portfolio artwork, portrait, logos, and video thumbnails; local open-source fonts and license notices.
- `asset-sources.json`: original image/poster/video locations used to migrate your portfolio.

The original artwork and portrait are bundled locally, so the image galleries do not require the Webflow site. The original videos open at the existing Webflow-hosted MP4 URLs and the original Figma/Google Drive/Calendly/social links are carried over. Those external destinations must remain accessible (the ZIP does not contain the full video files). The previous portfolio's Resume item pointed to a placeholder (#), so no unverified resume URL has been added. The visible gallery captions use neutral descriptive titles where the original page did not provide project names. Two of the original video posters are blank; those projects use simple title covers instead.

## Image preview controls
Click any work in the Figma or graphic design galleries to open the preview. Use the on-screen buttons or left and right arrow keys to navigate; press Escape to close.


## Creative VA update

The portfolio presents creative VA services, three case studies, a video preview dialog, a self-initiated 30-day content calendar, and a printable public skills profile. It does not assert unverified employment history, testimonials, metrics, or availability. Replace the skills profile with a complete approved CV when one is available, and keep sample work clearly identified as such.

- `profile.html`: public skills profile with a print / save-as-PDF action.
- `creative-va-content-plan.csv`: 12 concept posts across a sample 30-day calendar.
- `favicon.svg`: scalable JB monogram.
