# Kazi Shahriar Sharif — Professional Portfolio

A multipage, responsive portfolio built with HTML, CSS, and vanilla JavaScript. It is a separate project from the personal website and reuses its general design-system approach.

## Pages
- `index.html` — Homepage and featured academic project
- `about.html` — Background, education, and transferable teaching experience
- `projects.html` — Academic project details
- `resume.html` — Web résumé with browser Print / Save as PDF
- `contact.html` — Contact options and a mailto-based message form

## Run locally
1. Extract the project folder.
2. Open the folder in Visual Studio Code.
3. Start `index.html` with the Live Server extension, or serve the folder using any static HTTP server.

No build step or package installation is required.

## Before publishing
1. Add your real portrait to `assets/images/profile.jpg` and update the homepage portrait placeholder in `index.html` to use it.
2. Open `js/site-config.js` and add your public email, LinkedIn URL, and GitHub URL.
3. Fill in the Cambridge International A Level and IGCSE institution names, completion years, and (optionally) subjects/results in both `about.html` and `resume.html`. Verify the university education status, coursework, work history, dates, and project contribution wording. The current copy intentionally avoids inventing missing dates, contact details, or project links.
4. Replace the web résumé draft with a fully verified CV once all details are confirmed. The current Resume page can be printed or saved as PDF from the browser; it is not a substitute for a finalized job-application CV yet.
5. Add project repository/demo links and screenshots only when they are ready to share.
6. Test every page and link on desktop and mobile.

## Contact form
The form uses a `mailto:` link. It opens the visitor's configured email application; it does not send messages through a server. A hosted form service or backend would be needed for direct web submissions.

## Deployment
This is a static website and can be hosted on Netlify, Vercel, or GitHub Pages. Publish the contents of this folder as the site root. Configure a custom domain separately if desired.

## Project structure
```text
professional-portfolio/
├── index.html
├── about.html
├── projects.html
├── resume.html
├── contact.html
├── css/
│   ├── styles.css
│   ├── components.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── site-config.js
│   ├── contact.js
│   └── resume.js
└── assets/
    ├── images/
    ├── icons/
    └── documents/
```


### Education details included
- Cambridge International A Levels — private candidate, British Council Bangladesh, 2019.
- Cambridge International O Levels — private candidate, British Council Bangladesh, 2016.
- A Level subject list is intentionally omitted from the portfolio.
