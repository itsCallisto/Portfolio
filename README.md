# Ashutosh’s voxel portfolio

Open this folder in VS Code. Use Node 22.9+ and run these commands from this folder.

- `npm run dev` starts a local preview with automatic refresh. Open the address printed in the terminal. Stop with Ctrl+C. On Windows use `npm.cmd run dev` if PowerShell blocks npm.
- `npm start` runs the contact server and serves the site without live reload.
- `npm test` checks public files, script syntax, content links and private routes. It sends no mail.
- `npm ci` installs the graphics build tools on a new machine. Only needed for rebuilding 3D scenes.
- `npm run build` compiles the three scenes. Commit the resulting bundles along with any source changes.

The site uses Tailwind and web fonts from the internet. Opening index.html directly skips the contact server. Use the local server to test messaging. A refresh discards any unsent draft.

## First edit

Open data/profile.js. Change the sentence after “Hey, I’m Ashutosh.” Save, then open About in the preview. Keep the backticks and HTML tags intact. Use trusted text only. Undo with Ctrl+Z.

| Change | Edit |
| --- | --- |
| Biography, character sheet, links, timeline | data/profile.js |
| Home title, player header, section markup | index.html |
| Project titles, technologies, descriptions, GitHub repositories, technical notes and demos | data/projects.js |
| Skill inventory and learning list | data/skills.js and assets/images/*.svg |
| Trophy names, dates and unlock text | data/achievements.js |
| Résumé and portrait | Replace assets/resume.pdf and assets/images/portrait.png with the same filenames |
| Palette and pixel font | css/theme.css, js/tailwind-config.js and css/workbench.css |
| Mobile | css/mobile.css, js/mobile.js and section-specific media queries |
| Loader and island animation | js/intro.js and css/animations.css |
| Tabs, shortcuts, project interactions | js/navigation.js and js/projects.js |
| Terminal commands and email links | js/contact.js |
| Email recipient and delivery | server/contact-server.cjs |

## Adding a project

1. In data/projects.js duplicate an entry in catalog with a new key, such as dashboard. Separate entries with commas. Keep ledger and brand for the existing keyboard shortcuts.
2. In notes add the same key with three strings for category, flow and technical explanation. The repo field is the repository name under itsCallisto.
3. Save and test the arrows in Projects. The count updates automatically. Additional projects reuse the vault artwork. The brand key uses the radar.
4. Optional live demos require an entry in window.portfolioDemos such as `dashboard: { enabled: true, url: "https://example.com/" }`. Use your actual deployment URL. Omit the entry or set enabled to false to keep it disabled. This only displays a link and never runs repository code.

Skill rows are ordered by name, SVG filename without extension, category number, description and optional project key. Keep the six cube faces and at least one skill per category. For the two 3D trophies, keep both rows and matching date entries in the same order. New physical trophies require scene edits.

## Editing 3D artwork

Edit js/campsite.js, js/vault.js or js/achievements.js, then run `npm run build`. Avoid editing generated *.bundle.js files. The campsite GLB is stored as base64 in assets/models/camp.js for direct local viewing. js/decoder.txt is the Draco decoder. Leave both intact for ordinary edits.

## Private settings and recovery

The local .env contains Resend settings. Never upload it, expose it in browser scripts or serve the entire directory with a generic static server. Use the included server. On a new computer copy .env.example to .env and supply your own values. Restart after server or environment changes. Use a separate PORT if another preview occupies 3000.

Git is initialized locally. Check changes with `git status` and `git diff`. Save a checkpoint with `git add .` and `git commit -m "Update portfolio"`. No remote is configured.

The sibling outputs folder is the untouched original. The sibling original-portfolio.zip is a separate copy without secrets. Extract it into a fresh folder and open banking-workbench.html to revisit the original. Keep the private .env separately for email.
