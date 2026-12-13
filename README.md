# Ashutosh Singh · Voxel Portfolio

[GitHub](https://github.com/itsCallisto) · [LinkedIn](https://linkedin.com/in/ashutosh-singh-0a012a315) · [Résumé (PDF)](assets/resume.pdf)

I’m Ashutosh, a computer science student in Kerala focused on backend engineering. I built this Minecraft-inspired portfolio as a small 3D world where each object gives you a way into my work.

Start at the campsite. The notebook opens my projects, the backpack holds my skills, and the lantern takes you to a terminal where you can send me a message. If you prefer a straight path, use the section tabs or follow the **Continue** buttons.

## Inside the workshop

| Section | What you can do |
| --- | --- |
| About | Meet my voxel character, expand the short bio, and follow my timeline. |
| Projects | Rotate a vault or radar, inspect the architecture, and open the source code. |
| Skills | Turn the technology cube, filter the inventory, and see where I’ve used each tool. |
| Achievements | Explore the orbital trophy room and uncover the stories behind my two NASA Space Apps Global Nominations. |
| Contact | Type `/help` to see the commands, `/resume` to get my résumé, or `/message` to write to me. |

On desktop and mobile, a pixel arrow points to more content below. A segmented XP bar tracks reading progress within each section.

## Featured projects

### [Banking Ledger](https://github.com/itsCallisto/bankingLedger)

A banking API built with **Node.js, Express, MongoDB, and Mongoose**. The vault opens onto two decisions behind the API — how account lookups stay scoped to the authenticated owner and why monetary values are stored as integer paise.

### [Brand Monitoring System](https://github.com/itsCallisto/BrandMonitoring)

A **Python, FastAPI, PostgreSQL, and Streamlit** pipeline that collects Reddit mentions and extracts topics and sentiment. The radar exhibit follows the data from individual posts to a dashboard for comparing brands.

Both exhibits link to source code. Live demos are disabled by default and can be enabled individually in [data/projects.js](data/projects.js).

## How it works

- **Rendering** — Three.js and WebGL power the campsite, project models, and trophy room. Canvas draws the loading sequence and floating island.
- **Interface** — Vanilla JavaScript, Tailwind CSS, and custom CSS handle the inventory, terminal, responsive layouts, and scroll effects.
- **Contact** — A Node.js server validates messages and passes them to Resend. Without email credentials, visitors can open a draft in their email app.
- **Build** — esbuild bundles the three 3D scenes. The compiled files are included, so editing content requires no graphics build.

## Run locally

Use **Node.js 22.9 or later** and npm. From the repository root, run the following commands.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://127.0.0.1:3000) or the address printed in the terminal. The preview reloads when you save a change. Tailwind and web fonts load from the internet.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local preview with live reload. |
| `npm start` | Serve the portfolio and contact API without live reload. |
| `npm run build` | Rebuild the Three.js scene bundles after editing their source. |
| `npm test` | Check public files, script syntax, project and skill references, and private routes without sending email. |

## Email delivery (optional)

1. Copy [.env.example](.env.example) to `.env` in the repository root.
2. Set `RESEND_API_KEY` and `RESEND_FROM` using a sender authorized in your Resend account. Set `PORT` if you want a port other than 3000.
3. If you’re adapting this project, change the recipient in [server/contact-server.cjs](server/contact-server.cjs) and the fallback address in [js/contact.js](js/contact.js) before testing.
4. Restart the server. In Contact, enter `/message` and review the draft before sending.

Keep `.env` private. Use the included Node.js server for direct delivery. Static hosting alone cannot run the contact API.

## Customize the portfolio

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

### Local content editor

Run `npm run admin` in a second terminal, or double-click **Start editor.cmd** on Windows. Open the private URL printed in that terminal. The port and key change each time. Keep the terminal open while editing and press Ctrl+C when finished. The editor listens only on 127.0.0.1, separately from the public site. Never share the link.

- **Projects** — Add an item with a unique ID, choose a vault or radar, and enter its technical notes. Leave the repository blank to hide GitHub. Live demos start disabled. Enabling one requires an HTTPS address and adds a link only. Access control for the destination belongs to that deployment. Removing a project unlinks its skills.
- **Skills** — Select a category, logo and optional related project. Check Currently learning to move the skill to that list. To add a custom logo, put a trusted SVG with a simple filename in assets/images and restart the editor.
- **Achievements** — Choose a globe or cup. Selecting a shared trophy cycles through its achievements. A shared event name becomes the room heading.
- **Résumé** — Replace the public PDF with a file up to 5 MB. Review it for personal information before publishing.

Use **Save changes** for each item. Refresh the portfolio or run `npm run dev` for automatic reload. Edits update data files and assets/resume.pdf locally. Review the Git diff and deploy as usual to update a hosted site. Manually written biography and timeline references stay unchanged.

The editor saves the previous versions of changed files under .admin-backups, excluded from Git. To undo a save, close the editor and copy the files from the matching backup folder back to their original relative paths. Keep backups private. Never serve the project root with a generic static server. For manual data edits, change only the JSON arrays at the top of the data files. Run `npm run test:admin` to exercise the editor on temporary copies.

### Editing 3D artwork

Edit js/campsite.js, js/vault.js or js/achievements.js, then run `npm run build`. Avoid editing generated *.bundle.js files. The campsite GLB is stored as base64 in assets/models/camp.js for direct local viewing. js/decoder.txt is the Draco decoder. Leave both intact for ordinary edits.
