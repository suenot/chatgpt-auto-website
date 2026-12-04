# ChatGPT Auto website

Static one-page site that explains ChatGPT Auto: a local MCP server (`chatgpt-bot`) through which Claude Code or Codex runs many ChatGPT chats on the owner's own subscription, with one Camoufox tab doing the typing.

No build step. Plain HTML, CSS and JS. Fonts and GSAP (with ScrollTrigger) are served from `assets/`, so the page makes no third-party requests and runs under a strict Content-Security-Policy (`vercel.json`).

```sh
python3 -m http.server 8000   # then open http://localhost:8000 (?lang=ru for Russian)
```

| File | What it holds |
|---|---|
| `index.html` | Page structure and the English copy (`data-i18n` keys) |
| `i18n.ru.js` | Russian strings for every key |
| `i18n.js` | Language switch, `T(key, en)` for strings built in JS |
| `theme.js` | Light and dark theme switch |
| `styles.css` | Tokens and layout |
| `main.js` | Canvas animations, the reply-check demo, scroll choreography |
| `404.html` | The not-found page, in both languages |
| `robots.txt`, `sitemap.xml` | Crawling rules and both language versions of the page |
| `vercel.json` | Deploy settings and the security headers |
| `assets/fonts/`, `assets/vendor/` | Self-hosted fonts (OFL, see `assets/fonts/LICENSE.md`) and GSAP |
| `docs/copy.md` | Why the page says what it says: meanings, headline shortlists, choices |
| `docs/og.html`, `docs/render-icons.py` | Source of the link-preview image and the icons, and the script that renders them |

Version: `package.json` is the single source; the footer reads it. Every release gets an entry in `CHANGELOG.md` and an annotated tag `vX.Y.Z`.

Facts on the page (timings, file names, tool names, install commands) come from `bot.py`, `mcp_server.py` and the README of [suenot/chatgpt-auto-mcp](https://github.com/suenot/chatgpt-auto-mcp). When those change, update the copy here too.

License: site code [MIT](LICENSE); fonts under the SIL Open Font License; GSAP under its own license (see the file headers in `assets/vendor/`).
