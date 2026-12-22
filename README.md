# NexGenOrg website

Marketing website for [NexGenOrg](https://github.com/dinindut4n/NexGenOrg) — a virtual organisation of AI bots
where bots recommend and humans approve.

A plain static site: HTML, CSS and a little JavaScript. No build step.

| File | What it is |
| --- | --- |
| `index.html` | Home page: how it works, the bot team, safeguards, demo request form |
| `privacy.html` | Privacy notice (**draft — review before launch**) |
| `styles.css` | Styles, using the NexGenOrg blue/white/grey brand |
| `script.js` | Sends the demo request form |
| `config.js` | Where the form sends entries (Google Apps Script URL) |
| `google-apps-script/` | Script that saves form entries to a Google Sheet — see its README |
| `assets/` | Logo, icon and the Inter font (SIL Open Font Licence) |

## Preview locally

```powershell
python -m http.server 8080
```

Then open <http://localhost:8080>.

## Connect the form

Follow [google-apps-script/README.md](google-apps-script/README.md), then paste the web app URL into `config.js`.

## Publishing options (later)

- **GitHub Pages** — free; on a free GitHub plan the repository must be public (private repos need GitHub Pro).
- **Netlify / Cloudflare Pages / Vercel** — free tiers that work with a private repository.
- Add your own domain with any of these.

## Before launch

- [ ] Connect the form (above) and send a test entry
- [ ] Have the privacy notice reviewed; add company name and contact details
- [ ] Choose a domain
