# Sulaiman Mariam Opeyemi: portfolio website

Four pages: index.html (Home), about.html, work.html, contact.html.

## Structure
    index.html, about.html, work.html, contact.html
    css/style.css     design tokens (CSS variables), typography, components
    js/main.js        shared header/footer, all editable content (SITE), project dialog, form
    assets/images     portrait and before/after project screenshots
    assets/documents  CV PDF (Sulaiman-Mariam-CV.pdf)
    assets/icons      reserved for icons

## Running it
Open index.html in a browser, or serve the folder with any static server (e.g. `python3 -m http.server`).
Serving from a folder is recommended so the project dialog and links behave as they would live.

## Tailwind
Tailwind is loaded from the CDN with the brand colours registered in each page's head script.
Most styling lives in css/style.css for this prototype. To migrate to a build, install Tailwind, point its content config at the HTML and JS files, and move the tokens into tailwind.config.

## Content notes
- Portrait: assets/images/portrait.jpg (index.html, about.html)
- Project case studies and before/after screenshots: SITE.projects in js/main.js and assets/images
- CV: assets/documents/Sulaiman-Mariam-CV.pdf (linked from index.html)
- Testimonials: SITE.testimonials in js/main.js (first entry is the Maple Muse feedback; remaining are placeholders)
- Contact details: contact.html (contact list) and the footer in js/main.js

## Contact form
The form validates input, then posts to the configured endpoint.
Set `data-endpoint` on `#contact-form` in contact.html to a form-handling URL, for example a Formspree or similar endpoint that accepts POST and returns a 2xx status. Until then, visitors see a "not connected yet" message instead of a fake success.

`data-endpoint` on `#contact-form` in contact.html is set to the Formspree endpoint `https://formspree.io/f/mnpvdqjr`. The endpoint accepts POST and returns a 2xx status.
