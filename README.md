# Google Apps Script Redirect Portal (React + Tailwind CSS)

A simple, zero-build **React 18 + Tailwind CSS** page with a single button that redirects users to your **Google Apps Script Web App**.

## Setup

1. `APPS_SCRIPT_URL` in [Index.html](Index.html) is already configured to point to your deployed Web App URL:

   ```js
   const APPS_SCRIPT_URL =
     'https://script.google.com/macros/s/AKfycbz89os3NuZ235Xj4z3LYYt73QUaplTOGPBNxvPaGIo2SkN1bwo3AMGkCnV8BewqBIo2Gg/exec';
   ```

2. Use it either way:
   - **Standalone:** Host [Index.html](Index.html) anywhere (or open it directly in a browser).
   - **Inside Google Apps Script:** Copy [Code.gs](Code.gs) and [Index.html](Index.html) into your Apps Script project (`Index.html` named `Index`) and deploy as a **Web app**. The button uses `target="_top"` / `window.top.location.href` so it breaks out of the Apps Script iframe cleanly.
