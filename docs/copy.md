# Copy record

How the site's meanings and headlines were chosen (2026-12-04, v1.0.0). Two authors wrote variants: Claude and Codex (gpt-6.2-sol, effort high). Claude judged and chose.

## What was wrong before

- The project was described as an autopilot that keeps chats going with "continue". That is the legacy auto mode. The default is manual: the terminal agent reads each answer and decides the next step.
- No word on who decides, how a reply is verified, or why the account is not hammered.
- Generic SaaS layout and copy that could fit any tool.

## Meanings

Codex proposed 16 candidates; Claude added the reply-identity angle. Kept 8, one per section:

1. The slow part with many long-running chats is the follow-up: noticing a finished answer, reading it, choosing the next question. (thesis)
2. Claude Code or Codex runs ChatGPT chats through a local MCP server, on your subscription, no API key. (hero)
3. A task travels send() → file queue → one browser worker → ChatGPT → replies/ → wait(); the agent decides, the browser only types. (path)
4. Only a finished, stable answer to the active request counts; an unverified send is never resent. (checks)
5. One tab, typing at a human pace, 25 s between any two sends, backoff for chats that fail to load. (pacing)
6. Replies are untrusted findings; they cannot approve deploys, live trading, paid calls or key changes. (limits)
7. It runs on your machine (Mac, Windows PC or server): one profile, restart after crash, start at login, `touch STOP`. (run)
8. Long work survives: handoff to a new chat, tracking by ID, state in files. (run, notes)

Dropped as sections: the origin story (30+ chats, 230 answers in a week), model and effort details, the legacy auto mode, the exact identity fields (moved into the checks demo), Gemini research (belongs to the orchestrator's instructions, not the product).

## Headlines: shortlists and winners

| Section | Claude | Codex (its picks) | Winner and why |
|---|---|---|---|
| Hero | product name as display type; lead carries the meaning | "Run ChatGPT chats from your terminal", "Give your terminal agent ChatGPT workers" | Name as h1 plus Claude's lead: the name is unfamiliar, the lead says who does what on whose account in one breath |
| Thesis | "A deep answer takes minutes. With ten chats open, the slow part is you…" | "Every finished answer needs a next step" | Claude's: names the reader's real bottleneck before naming the tool |
| Path | "Your agent decides. The browser types." | "The terminal agent decides what's next", "From terminal task to saved reply" | Claude's: both halves of the split in five words; corrects the autopilot misreading |
| Checks | "Only the answer to your request counts" | "Count only replies to the active request" | Claude's: same meaning, reader's words ("your request") instead of system words ("active request") |
| Pacing | "Ten chats, one tab" | "One tab for all your chats", "At least 25 seconds between sends" | Claude's: the contrast is the point; the 25 s goes in the kicker and the body |
| Limits | "Answers are findings, not orders" | "Worker replies can't approve actions" | Claude's: the only not-X-but-Y line on the page, kept because the contrast is the meaning |
| Run | "Runs on your Mac" | "Start the worker on your Mac" | Claude's: states where it lives; the commands below are the how. Since 1.1.0 the last word rotates Mac / Windows PC / server (owner request); screen readers get the full list |

Bodies: pacing body adapted from Codex body 1; the others are Claude's, checked against `bot.py` and `mcp_server.py` numbers (TARGET_CPM 400, MIN_GAP 25 s, 2.5 s stability, 30 min busy retry, backoff 1m…6h).

Limits pairs: Claude's four (deploy, live trading, API key, "it works now"), more concrete than Codex's.

## Russian

Same meanings, written in Russian rather than translated: "Решает агент. Браузер только печатает.", "Засчитывается только ответ на ваш запрос", "Десять чатов, одна вкладка", "Ответы проверяют, а не исполняют", "Работает на вашем Mac / ПК с Windows / сервере". Rules: plain "е", straight quotes, no calques.

## Contact block (1.1.0)

Owner brief: "want the tool? write to t.me/suenot", a block at the bottom.

Meanings considered:
- There is no public download; you get it from the author. **Kept** (Codex dropped it; kept because without it "write to the author" reads as support, not as the way to get the tool).
- One Telegram message is the whole process. **Kept**, and t.me/suenot stays visible as text, not only behind the button.
- Say where you will run it (Mac, Windows, server). **Kept**: it ties to the rotating "Runs on your …" and saves a round of questions.
- It works on your own subscription, with Claude Code or Codex. Dropped: the page already says it.

Headlines, Claude: "Want to run it yourself?", "Want ChatGPT Auto?", "Ask for a copy", "No download page. Just ask.", "Get it from the author", "Want this tool?". RU: "Хотите запустить у себя?", "Хотите себе такую утилиту?", "Нужна утилита?", "Утилиты нет в открытом доступе", "Нужен ChatGPT Auto?".
Headlines, Codex picks: "Request ChatGPT Auto", "Want ChatGPT Auto?"; RU "Нужен ChatGPT Auto?", "Как получить ChatGPT Auto".

Winner: "Want ChatGPT Auto?" / "Нужен ChatGPT Auto?". Both authors had it, and it is closest to the owner's own words.
Body: Claude's ("There is no public download. Write to the author on Telegram and say where it will run: Mac, Windows or a server."), because Codex's bodies only repeated the handle. Button: "Message on Telegram" / "Написать в Telegram" (same in both).

Full Codex outputs were kept in the session scratchpad and are not part of the repo.
