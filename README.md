# Karori Vet Clinic & Island Bay Vet Clinic website

A modern, responsive static site to replace the old Wix site at karorivet.co.nz. Plain HTML, CSS and JavaScript: no build step, so it can be hosted anywhere (GitHub Pages, Netlify, Cloudflare Pages).

## Pages
- `index.html` home: hero, both clinics with live "open now" status, services, testimonials
- `team.html` staff profiles
- `services.html` detailed service descriptions with jump links
- `history.html` history timeline and community support
- `register.html` new pet registration form
- `contact.html` phone, hours, maps and a contact form

All text was taken from the current site.

## Before going live
1. **Forms**: the register and contact forms need somewhere to send submissions. Create a free form endpoint (for example Formspree) and put its URL in the `data-endpoint` attribute of the `<form>` in `register.html` and `contact.html`. Until then, submitting shows a "please call us" message.
2. **Images**: photos are currently loaded from the old Wix media CDN. Run `./scripts/fetch-images.sh` to download them into `images/` and switch the pages to the local copies, so they keep working after Wix is cancelled.
3. **Opening hours** are in the HTML and in `HOURS` at the top of `js/main.js` (used for the "Open now" badge). Update both if hours change.

## Run locally
```
python3 -m http.server 8000
```
then open http://localhost:8000.
