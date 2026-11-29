# Arish Manasia — Personal Portfolio

A responsive, static personal portfolio built with semantic HTML, CSS and vanilla JavaScript. The visual direction is an editorial technology portfolio: warm paper tones, charcoal typography, a restrained vermilion accent, original CSS/SVG process illustrations and clear case-study storytelling.

## Run locally

Open `index.html` in a browser, or serve the folder with any static server, for example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy

The project is static and can be deployed to Vercel, Netlify, GitHub Pages or any static hosting provider. The included `vercel.json` configures clean static hosting.

## Update content

Most portfolio content lives in `index.html`. Skills, education, publications, experience, certificates and workshops are grouped into clearly labeled sections. Project case studies use `<details>` elements for accessible expansion. The JavaScript handles navigation, the animated fixed Back-to-Top control with a scroll-progress ring, project filters, scroll progress, reveal-on-scroll, exclusive skill disclosures, count-up reference points and the email draft form.

## Assets

- `assets/Arish_Manasia_Resume.pdf` — updated résumé supplied on 26 November 2026, including the Innovator Web Solutions role and revised technical skills.
- `assets/favicon.svg` — compact connected-path mark matching the header wordmark.
- `assets/og-arish.png` — social sharing graphic.

## Functional notes

- Resume links download the included PDF.
- LinkedIn, GitHub and phone links use the supplied profile details; the website email is the dedicated address arishmanasia.work@gmail.com.
- Project filters work client-side.
- Project details and Technical Expertise disclosures expand inline and remain keyboard accessible. Research, certificate, achievement, workshop and internship-document links are taken from the supplied résumé PDF where links are present. Two industrial-visit entries in the résumé do not contain link annotations, so those two remain informational text.
- The contact form submits directly to Web3Forms with its free, zero-configuration hCaptcha integration. See `CONTACT-FORM-SETUP.md` for dashboard, local testing and Vercel Preview instructions.
- The first three featured projects use conceptual interface/process illustrations rather than screenshots of working products. Kidney Stone Detection is intentionally text-led in the secondary project list, with no image.


## Recent refinements

- Replaced the header identity with an abstract connected-path emblem and matched favicon; no initials or personal name appear in the header.
- Removed the redundant footer Back to Top link; the single fixed floating control appears after the visitor scrolls and shows a down arrow before the page bottom and an up arrow at the bottom; clicking travels to the opposite page edge.
- Removed the misleading hero figure counter and the Kidney Stone Detection image.
- Added motion-respecting count-up animations to the three résumé-backed reference numbers.
- Rebuilt the Technical Expertise plus/close marks from centered CSS strokes for consistent alignment.


## Latest interaction refinements

- The two moving workflow beads now start at the same phase and use the same duration; both dotted routes share one cadence and direction for synchronized motion.
- The header retains the exact wordmark “ARISH MANASIA” with the descriptor “BUILDING PRACTICAL SYSTEMS”; only the adjacent icon is a custom connected-path mark.
- Reference point count-up behavior is unchanged; the main numbers retain the original full-size, high-contrast typography while the “/10” suffix remains secondary.
- The single floating Back-to-Top control appears after the visitor scrolls down, always shows an upward-pointing arrow, and returns to the absolute top. Its accent ring tracks page scroll progress.


## Header copy and refresh behavior

- The header wordmark is “ARISH MANASIA” with “BUILDING PRACTICAL SYSTEMS” beneath it. Only the adjacent icon is a custom connected-path emblem.
- Portfolio descriptions use neutral, résumé-grounded wording rather than addressing the reader as “you”. Official workshop titles are retained as written.
- Browser scroll restoration is set to manual on refresh/reload navigations, and the page resets to the absolute top when a reload completes. Normal back/forward history behavior is left unchanged.


## Latest requested refinements

- Added a scroll-linked progress ring around the fixed page-edge control. The accent arc fills as page scroll progress increases and recedes when scrolling upward; the existing arrow behavior and control functionality are unchanged.
- Updated the About section wording to remove the unsupported reference to computer vision.
- Removed the decorative “01 / 03” form marker; the contact form is a single enquiry form, not a three-step flow.

## Selected Work update — November 2026

- The featured current-work case study now represents the AI & Business Technology Developer role at Innovator Web Solutions (October 2026 — Present).
- The card highlights Gmail and Google Sheets workflows, spreadsheet-driven automation, Python/Playwright/gspread prototypes, REST API and webhook exploration, and website assessments.
- Edinms Express remains listed only as previous professional experience and in the historical publication context where supported by the résumé.


## Latest publication and case-study refinements — November 2026

- Reworked the Innovator Web Solutions case-study diagram to reflect the current role: operational data in Google Sheets, Apps Script/JavaScript workflow logic and Gmail communication/follow-up monitoring. Python, Playwright, gspread and REST API/webhook exploration are shown as supporting prototypes and integration work.
- Updated the publication link for “AI in Healthcare and Biotechnology: Transforming Industries through Innovation” to the restored IJSREM publication URL supplied by the portfolio owner.


## Experimental motion edition — November 2026

This is an optional motion-enhanced edition based on the approved Innovator Web Solutions case-study portfolio. It retains the original content, design system, colours, responsive layouts, resume, links and functionality, while adding: staggered editorial entrances, synchronized workflow motion, subtle hero-map pointer response, project-art spotlights and gentle project-card tilt on fine pointers, animated interface details, refined hover/focus transitions, and active-section navigation feedback. All motion respects `prefers-reduced-motion`; pointer-based effects are disabled on touch and smaller screens. The prior approved ZIP remains a separate fallback and was not modified.


## Contact form and hCaptcha

The contact form submits directly to Web3Forms using its free zero-configuration hCaptcha integration. The Access Key is a public form identifier and is intentionally used by the browser-side request. The form includes a honeypot field, required-field validation, CAPTCHA-token validation, sending/success/error states and a reset CAPTCHA after each submission attempt.

Complete the Web3Forms dashboard configuration and follow the local hostname instructions in `CONTACT-FORM-SETUP.md` before testing. A separate hCaptcha account or custom Site Key / Secret Key is not required for the Web3Forms free integration. Do not add any hCaptcha secret to frontend files.
