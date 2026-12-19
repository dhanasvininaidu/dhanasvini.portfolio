# Dhanasvini Naidu — Personal Portfolio

A clean, modern, and restrained personal portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for **Dhanasvini Naidu**, a third-year B.Tech Computer Science and Engineering (IoT) undergraduate at Swami Vivekananda Institute of Technology (SVIT), affiliated with JNTUH, Hyderabad, India.

## Design Philosophy

- **70% professional technology portfolio / 30% subtle cosmic identity**.
- Deep navy palette with restrained **cyan** and **violet** accents.
- Lightweight global starfield, faint constellations, and occasional low-frequency diagonal meteors rendered via a single HTML5 Canvas (`js/cosmic-bg.js`) that pauses when the tab is hidden and renders statically under `prefers-reduced-motion`.
- Clean outline Lucide-style icons embedded inline with zero external icon/CDN dependency bloat.

## Folder Structure

```text
Dhanasvini Portfolio/
├── index.html                 # Main portfolio document & SEO metadata
├── css/
│   ├── variables.css          # Deep navy, cyan, violet & typography tokens
│   ├── base.css               # Reset, cosmic backdrop layer & accessibility helpers
│   ├── layout.css             # Responsive grids, header, mobile drawer & footer
│   ├── components.css         # Buttons, cards, flagship project, modal, resume & contact
│   └── animations.css         # Subtle scroll reveals & reduced-motion support
├── js/
│   ├── config.js              # Centralized contact links & resume toggle
│   ├── cosmic-bg.js           # Subtle starfield, constellations & occasional meteors
│   ├── projects.js            # Project filtering, modal & graceful link visibility
│   └── main.js                # Navigation, scroll-spy, reveals, contacts & resume state
├── assets/
│   ├── images/
│   │   ├── favicon.svg
│   │   └── og-preview.svg
│   └── resume/
│       └── README.md          # Instructions for adding your real resume PDF
└── README.md
```

## Customization

### Contact Information
All contact buttons, hero social links, contact cards, and footer icons read from `js/config.js`:
- **Email**: `dhanasvininaidu9@gmail.com`
- **GitHub**: `https://github.com/dhanasvininaidu`
- **LinkedIn**: `https://www.linkedin.com/in/dhanasvini-naidu-a550b33a9/`

### Personal Photograph
Place your real photograph at:
`assets/profile.jpg`
The hero circular portrait frame automatically loads it with `object-fit: cover` and `object-position: center top` (no distortion or edits). While `assets/profile.jpg` is not yet present, a clean cosmic `DN` monogram placeholder renders gracefully without breaking the layout.

### Activating Resume Download
While no PDF is present, the download button is gracefully hidden and replaced with a **Request via Email** action. To enable direct download:
1. Save your real PDF to `assets/resume/Dhanasvini_Naidu_Resume.pdf`.
2. In `js/config.js`, set `resume.enabled` to `true`.

### Adding Project Links
In `js/projects.js`, fill in `links.github` or `links.demo` for any project. Empty links stay hidden automatically so no broken or placeholder links are ever shown.

## Local Preview & Deployment

### Local Preview
Open `index.html` directly, use VS Code **Live Server**, or run:
```bash
python -m http.server 8090
```

### Deployment
- **GitHub Pages**: Push to `main`, open **Settings → Pages**, deploy from branch `main` / `/ (root)`.
- **Netlify / Vercel**: Import the repository with no build command and output directory set to `.`.

## Owner-Only Editing & Security Model

- This site is a **read-only static public portfolio**. Visitors can browse every section without signing in and have no editing controls, forms, client-side CMS, `localStorage` persistence, or write endpoints.
- **Who can edit:** Only the GitHub repository owner (`dhanasvininaidu`) with authenticated repository push access can modify content, skills, projects, images, or configuration by committing to `main`.
- **Recommended owner safeguard:** Keep two-factor authentication (2FA) enabled on GitHub so nobody else can push changes or alter Pages settings.
- **Future editor/admin rule:** If a web-based editor is ever introduced in the future, it must enforce secure owner authentication and **server-side authorization**—never frontend button hiding or client-side checks alone.
