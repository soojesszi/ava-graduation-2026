# Ava Zuniga Graduation Party Website

This is the website project for Ava Zuniga's Graduation Party.

## Party Details

- Date: Saturday, July 11, 2026
- Time: 5:00 PM to 12:00 AM
- Location: 220 N Glenwood Blvd., Tyler, TX 75702
- Theme: Vogue-inspired black, white, gold, and blush

## Files

- `index.html` — main website page
- `style.css` — styling and responsive layout
- `script.js` — countdown, confetti, form handling
- `google-apps-script.js` — paste this into Google Apps Script to save submissions to Google Sheets
- `assets/images/` — Ava's photos, invitation screenshots, and mockup reference

## Google Sheets Setup

1. Open Google Drive.
2. Create a new Google Sheet named `Ava Graduation 2026`.
3. Rename the first tab to `Submissions`.
4. In that Sheet, go to `Extensions > Apps Script`.
5. Delete anything already there.
6. Paste the full contents of `google-apps-script.js`.
7. Click `Save`.
8. Click `Deploy > New deployment`.
9. Click the gear icon and choose `Web app`.
10. Description: `Ava Graduation Website Form`
11. Execute as: `Me`
12. Who has access: `Anyone`
13. Click `Deploy`.
14. Copy the Web App URL.
15. Open `index.html` and find:

```html
window.AVA_SITE_CONFIG = {
  googleScriptUrl: ""
};
```

16. Paste your Web App URL between the quotes.

Example:

```html
window.AVA_SITE_CONFIG = {
  googleScriptUrl: "https://script.google.com/macros/s/YOUR-LONG-URL/exec"
};
```

## GitHub Pages Setup

1. In GitHub, create a new repository named `ava-graduation-2026`.
2. Upload all files and folders from this project.
3. Go to `Settings > Pages`.
4. Under `Build and deployment`, select:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Click `Save`.
6. Your website will publish at a link similar to:

`https://YOUR-GITHUB-USERNAME.github.io/ava-graduation-2026/`

## Social Links

Ava's public social links have already been added: Instagram, YouTube, Facebook, and TikTok.

## To Add Later

- RSVP form
- Photo upload form
- After-party mode
- Gallery update with party photos
- QR code for invitations and signs
