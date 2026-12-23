# Google Apps Script Redirect Portal (React + Tailwind CSS)

A simple, zero-build **React 18 + Tailwind CSS** page with a single button that redirects users to your **Google Apps Script Web App**.

## Setup

1. `APPS_SCRIPT_URL` in [index.html](index.html) is already configured to point to your deployed Web App URL:

   ```js
   const APPS_SCRIPT_URL =
     'https://script.google.com/macros/s/AKfycbz89os3NuZ235Xj4z3LYYt73QUaplTOGPBNxvPaGIo2SkN1bwo3AMGkCnV8BewqBIo2Gg/exec';
   ```

2. Use it either way:
   - **Standalone / GitHub Pages / Vercel / Netlify:** Deploy the repo as-is (`index.html`, `assets/`, and `video/` at root).
   - **Inside Google Apps Script:** Copy [Code.gs](Code.gs) and paste [index.html](index.html) as an HTML file named `Index`, then deploy as a **Web app**. The button uses `target="_top"` / `window.top.location.replace(...)` so it breaks out of the Apps Script iframe cleanly.
