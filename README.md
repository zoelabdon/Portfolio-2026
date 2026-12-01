# Zoe Labdon Portfolio

An editorial, static portfolio built with HTML, CSS, and JavaScript. There is no build step or framework dependency.

## Preview locally

From the repository root, run a local web server so the résumé download and project pages work:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser. Stop the server with `Ctrl+C`.

## Update the portfolio

- Edit the homepage, experience, skills, and contact copy in `index.html`.
- Edit the Cape Cod and R1DE case studies in `projects/cape-cod.html` and `projects/r1de.html`.
- Keep the PR section as coursework and strategy until the hypothetical campaign is developed. The existing page intentionally contains no invented client or campaign.
- Replace the R1DE video at `assets/r1de-campaign.mov` when you have an approved export; keep the same filename or update the `<video>` source in `projects/r1de.html`.
- The résumé PDF is stored as Base64 text at `assets/Zoe-Labdon-Resume.pdf.b64`; the site decodes it into a downloadable PDF on click. Replace that file when the résumé changes.
- Cape Cod Instagram cards link to the original public posts. The displayed likes are a public snapshot reviewed December 1, 2026, and can change.
- Campaign mockups labeled “Self-initiated concept” are portfolio explorations, not claimed client deliverables.

The site uses remote Google Fonts and official Instagram post embeds. It remains readable and navigable if either external service is unavailable.
