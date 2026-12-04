# ChatGPT Auto website

Static one-page site that explains ChatGPT Auto: a local MCP server (`chatgpt-bot`) through which Claude Code or Codex runs many ChatGPT chats on the owner's own subscription, with one Camoufox tab doing the typing.

No build step. Plain HTML, CSS and JS; GSAP and ScrollTrigger come from cdnjs.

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
| `docs/copy.md` | Why the page says what it says: meanings, headline shortlists, choices |

Version: `package.json` is the single source; the footer reads it. Every release gets an entry in `CHANGELOG.md` and an annotated tag `vX.Y.Z`.

Facts on the page (timings, file names, tool names) come from `bot.py`, `mcp_server.py` and the root `README.md`. When those change, update the copy here too.
