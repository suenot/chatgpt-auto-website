# Changelog

All notable changes to the ChatGPT Auto website. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), versions: [SemVer](https://semver.org/).

## [Unreleased]

## [1.5.0] - 2026-12-04

### Changed
- The first section under the hero now says why to use ChatGPT at all: it is smarter than Codex and cheaper, but on its own it cannot touch your computer and stops after about ten minutes. CMDOP covers the first gap, ChatGPT Auto the second: Claude Code or Codex checks each answer and sends the next task. Before, the section only described the chore of watching many chats, which did not say what the tool is worth.

## [1.4.1] - 2026-12-04

### Changed
- The GitHub link in the closing block now opens the product itself, github.com/suenot/chatgpt-auto-mcp, instead of the workspace repository, which holds only submodules.
- The install block starts with `git clone` of that repository, installs from its `requirements.txt`, and stops the worker with `touch ~/.chatgpt-auto/STOP`: the worker's data now lives in `~/.chatgpt-auto`, apart from the code.

## [1.4.0] - 2026-12-04

### Changed
- The closing block now points to the code on GitHub instead of Telegram: "Read the code, then run it", with a link to github.com/suenot/chatgpt-auto. The structured data names the author by their GitHub profile.
- Fonts (Space Grotesk, Manrope, JetBrains Mono) and GSAP are served from the site itself instead of Google Fonts and cdnjs: no third-party requests, and a strict Content-Security-Policy is possible. Font licenses are in `assets/fonts/`.
- Shorter meta description (148 characters in English, 152 in Russian), so search results show it whole.
- Without JavaScript, or with reduced motion, the hero chain is shown lit and the platform line reads "Mac, Windows PC or server" instead of an empty rotating slot.

### Added
- Link previews: a 1200×630 image with the headline and the chain, Open Graph and Twitter tags, a favicon.ico for old browsers and an Apple touch icon.
- `robots.txt`, `sitemap.xml` with both languages, hreflang links, and a canonical that keeps `?lang=ru` as its own page.
- A 404 page in the site's style: the hero chain broken between "your link" and "a page", in English and Russian.
- Security headers on every response: Content-Security-Policy, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy. Fonts and vendored scripts are cached for a year.
- A "Skip to content" link for keyboard users.
- MIT license for the site code.

## [1.3.0] - 2026-12-04

### Changed
- The hero now gives the whole idea in two lines: "Claude runs ChatGPT. ChatGPT runs your computer." Under them a small live chain shows a task going from Claude Code through chatgpt-auto to ChatGPT, then through cmdop to your computer, one hop at a time. It pauses when the hero is off screen or the tab is hidden; with reduced motion it is shown lit and still. On phones the chain runs top to bottom.
- The hero note now starts with "no API key".
- The CMDOP section is cut to a headline, one sentence, the install command, the prompt line and one note (read-only until you allow more, no Windows yet), plus the guide link. The fact list and the connector details are left to the CMDOP guide.

## [1.2.0] - 2026-12-04

### Added
- A CMDOP section before the contact block: "Claude runs ChatGPT. ChatGPT runs your computer." CMDOP is an optional companion MCP that lets the worker chats read files, run tests and check servers on your Mac or Linux server. The section shows the install commands, the ChatGPT connector step, the prompt line that tells a chat to use it, and what keeps you in control (read-only first, every call recorded, no open port). It also says plainly that CMDOP has no Windows build yet. A CMDOP link is added to the top menu.

## [1.1.0] - 2026-12-04

### Added
- A contact block at the bottom: there is no public download, so readers who want the tool write to the author on Telegram (t.me/suenot).

### Changed
- "Runs on your Mac" now cycles Mac, Windows PC and server, in the run heading and the hero note. Screen readers get the full list, and with reduced motion the list is shown without animation.

## [1.0.2] - 2026-12-04

### Fixed
- The footer version was empty on the published site: Vercel does not serve `package.json`. The build now copies it to `version.json`, which the page reads first.

## [1.0.1] - 2026-12-04

### Added
- Published at https://chatgpt-auto.suenot.com (Vercel). Canonical URL and link preview tags, so shared links show the title and summary.
- `.vercelignore` keeps the internal copy notes and README out of the published site.

## [1.0.0] - 2026-12-04

The site is rebuilt around what ChatGPT Auto actually is: an MCP server that lets Claude Code or Codex run many ChatGPT chats on the owner's subscription, with one browser tab doing the typing.

### Added
- Hero animation: nine chats think in parallel while one tab visits them in turn, collects finished answers and types the next prompt.
- "Follow one task" section: a pinned, scroll-driven walk from `send()` through the file queue, the browser worker and ChatGPT to `replies/` and back to `wait()`.
- Reply checks: an interactive demo of the five checks with three cases (fresh answer, old answer on screen, send not confirmed) and their verdicts.
- Pacing: a ten-minute timeline of six chats and one tab, with the 25 s gap between sends and the backoff ladder for chats that fail to load.
- Limits: what a chat may claim and what the agent does instead (deploys, live trading, keys, "it works now").
- Setup and reference: install commands, the files the worker writes, all ten MCP tools, notes on long-running work.
- English and Russian, light and dark theme, version in the footer read from `package.json`.

### Changed
- Visual system follows the manipulator-warehouse site: Space Grotesk and JetBrains Mono, the same tokens and GSAP scroll patterns.
- All copy rewritten. The old pages described the bot as an autopilot that answers "continue"; the default today is manual mode, where the terminal agent decides every next step. The record of meanings and headline choices is in `docs/copy.md`.

### Removed
- The previous single-page layout and its copy.

## [0.1.0] - 2026-12-02

### Added
- First site: the ChatGPT Auto architecture, the MCP contract and tracking for unpinned MCP tasks.
