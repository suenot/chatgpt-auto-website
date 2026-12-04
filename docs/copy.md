# Copy record

How the site's meanings and headlines were chosen (2026-12-04, v1.0.0). Two authors wrote variants: Claude and Codex (gpt-6.2-sol, effort high). Claude judged and chose.

## What was wrong before

- The project was described as an autopilot that keeps chats going with "continue". That is the legacy auto mode. The default is manual: the terminal agent reads each answer and decides the next step.
- No word on who decides, how a reply is verified, or why the account is not hammered.
- Generic SaaS layout and copy that could fit any tool.

## Meanings

Codex proposed 16 candidates; Claude added the reply-identity angle. Kept 8, one per section:

1. The slow part with many long-running chats is the follow-up: noticing a finished answer, reading it, choosing the next question. (thesis; replaced in 1.5.0, see the last section)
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

## CMDOP section (1.2.0)

Owner brief: CMDOP (https://cmdop.ai) is "optional, but highly recommended": it lets ChatGPT work on your Mac, Windows PC or server, "almost like Codex". Mid-task the owner gave the framing: "ChatGPT Auto: Claude runs ChatGPT (through chatgpt-auto), and ChatGPT runs your computer."

Facts checked on cmdop.ai (2026-12-04): macOS 14+ app and a Linux command; **Windows is not supported yet** ("Windows is coming"), so the section says Mac or Linux server, although ChatGPT Auto itself runs on Windows too. A new connection can only read; writing and commands are switched on by hand; every call is recorded; no open port; the ChatGPT plan must allow a custom MCP server.

Meanings (Claude and Codex agreed on the first three):
1. With CMDOP the worker chats act on your own machines: read files, run tests, check servers. **Kept** (core).
2. It is optional; ChatGPT Auto works without it. **Kept** (owner's words).
3. You keep control: read-only first, commands by hand, every call logged, revoke any time. **Kept**, as the fact list, because the reader is wary of shell access for a chatbot.
4. How to set it up: Mac app or one Linux command, a custom MCP server in ChatGPT, then start a task with "work through cmdop mcp". **Kept**, as the code block (Codex dropped the prompt line; kept because it is how the owner uses it).
5. Platforms and the plan requirement. **Kept** as fact lines.
Dropped: pricing, MCP Registry, SDK licence, several machines in one chat, the 90-day approval.

Headlines. Claude: "Let ChatGPT work on your machine", "Stop pasting files into chats", "Almost Codex, on your ChatGPT plan", "Give the chats hands" and 10 more. Codex picks: "Let your ChatGPT workers check the repo", "You decide whether ChatGPT can run commands". RU: "Пусть ChatGPT работает на вашем компьютере", "Хватит вставлять файлы в чат"; Codex "Пусть ChatGPT сам заглянет в репозиторий".

Winner: the owner's own line, "Claude runs ChatGPT. ChatGPT runs your computer." / "Claude управляет ChatGPT. ChatGPT управляет вашим компьютером." It names the whole chain in two short sentences and places CMDOP as its second link, which none of the drafted variants did. The second sentence is in the accent colour because it is the part CMDOP adds.

Body: Claude's, rebuilt around the chain ("ChatGPT Auto is the first link … CMDOP is the second …"). Codex's body used the first person ("I recommend"), which the site does not use. Fact lines: Claude's, plus Codex's plan requirement.

## Hero chain and a shorter CMDOP section (1.3.0)

Owner feedback on 1.2.0: the CMDOP section is "too hard, too many words"; the meaning (chatgpt-auto plus CMDOP) belongs in the hero, with motion.

Meanings:
1. The whole product in one chain: Claude Code runs ChatGPT through chatgpt-auto; ChatGPT runs your computer through CMDOP. **Kept**, moved into the hero as the lead line plus a live diagram.
2. No API key, your own subscription. **Kept**, shortened into the hero note ("no API key, one browser tab on your …").
3. CMDOP is optional and how to add it. **Kept**, in the section, as one sentence and one command.
4. You stay in control (read-only first). **Kept**, as one muted line; the five-fact list is dropped (it lives in the CMDOP guide).
Dropped from the page: the connector address lines, "every call recorded", "no open port", the plan requirement.

Hero lead: the owner's line, unchanged ("Claude runs ChatGPT. ChatGPT runs your computer." / "Claude управляет ChatGPT. ChatGPT управляет вашим компьютером.").

Node role words (under Claude Code, ChatGPT, your computer). Claude: "decides / thinks / does the work"; RU "решает / думает / делает". Codex: "Starts chats / Assigns tasks / Runs commands"; RU "Открывает чаты / Ставит задачи / Выполняет команды"; also "Terminal / Assistant / Task runner", "Sends prompts / Gives instructions / Does work". Winner: Claude's first two ("decides", "thinks": one word each, which the owner asked for) and Codex's third ("runs commands": "does the work" was vague about what a computer does). The link labels are the tool names, chatgpt-auto and cmdop, so the diagram also says which tool does which hop.

Section headline. Claude: "Connect ChatGPT to your computer", "Give ChatGPT a computer". Codex picks: "Connect CMDOP", "Add CMDOP to ChatGPT"; RU "Подключите CMDOP", "Добавьте CMDOP в ChatGPT". Winner: "Add CMDOP to ChatGPT" / "Добавьте CMDOP в ChatGPT": the hero already says what it gives, so the section only has to say what to do.

Body: Codex's, shortened and starting with "Optional" ("Optional: with CMDOP, ChatGPT reads files, runs commands and starts tasks on your Mac or Linux server."). Footnote: Codex's, shortened ("Read-only until you allow more. No Windows yet.").

## Audit fixes and GitHub section (1.4.0)

### Contact block: GitHub instead of Telegram

The code is going public, so the contact block now sends readers to the repository.

Candidate meanings (mine and Codex's, merged):
- The code that drives your logged-in ChatGPT account can be read before you run it. **Chosen.** This is the first question a careful reader has about a tool that types into their account.
- The README goes from `git clone` to a first chat (install, sign in once, connect Claude Code or Codex). **Chosen.** It tells the reader where to start and what the end state is.
- It runs locally on your subscription with no API key. Dropped: the hero and the how-it-works section already say it.
- The repository holds the MCP server and the site as submodules. Dropped: an internal detail.
- "Open source". Dropped: no license has been chosen yet, so the claim would be false.

Headlines, mine: Read the code, then run it * / The code is on GitHub / Check what it does with your account / From git clone to first chat / See every line that touches ChatGPT / Run it from the repository / Clone it and connect your agent / All of it is in one repository / Start with the README / Your account, readable code / Get ChatGPT Auto.
Headlines, Codex: ChatGPT Auto on GitHub * / Set up ChatGPT Auto / Get the code / Explore the source code / Code and setup instructions / Clone the repository / Start with the README / Run ChatGPT Auto locally / Install the MCP server / Connect Claude Code or Codex / Use your ChatGPT subscription / Run it on your computer.

Winner: "Read the code, then run it" / "Прочитайте код, потом запускайте". It answers the trust question first and the action second. Codex's pick "ChatGPT Auto on GitHub" repeats the kicker above it (github.com/suenot/chatgpt-auto).

Body, winner (mine): "Everything that touches your ChatGPT account is in the repository. The README goes from git clone to a first chat: install, sign in once, connect Claude Code or Codex." Codex's best body listed the same steps but without the account sentence, which is the reason to read the code.

Button: "Open on GitHub" / "Открыть на GitHub" (mine) over Codex's "Open repository": the link leaves the site, so the label names where it goes.

JSON-LD author url now points to github.com/suenot.

### Meta description

The old one was 190+ characters and got cut in search results. New: 148 (EN) and 152 (RU) characters, stating what it is (a local MCP server), who drives it (Claude Code or Codex) and the two facts a searcher checks (many chats, your subscription, no API key). Codex's variants led with the same two meanings; its #10 "contact the author on Telegram" is now obsolete.

### 404 page

Codex and I both picked "Page not found" / "Страница не найдена" and "Back to home" / "На главную": the plain wording is the clearest and nothing cleverer earned its place. Body, mine: "Nothing lives at this address. The whole site is one page." It explains why any deep link misses, which Codex's "This link doesn't lead to a page" does not. The visual is the hero chain, broken between "your link" and "a page".

### Link-preview image alt

"ChatGPT Auto: Claude Code runs ChatGPT through chatgpt-auto, and ChatGPT runs your computer through cmdop." One sentence that carries the chain in reading order. Codex's arrow version (Claude Code → chatgpt-auto → …) reads badly in a screen reader.

## GitHub link target (1.4.1)

Owner decision 2026-12-04: the site links straight to the product repository, github.com/suenot/chatgpt-auto-mcp, not to the workspace (the workspace holds only submodules). The kicker shows the same address. The install block follows that repository's README: clone, install from `requirements.txt`, data in `~/.chatgpt-auto`. The run.c0 comment gained "code" because the block now starts with `git clone`. No other copy changed.

## Why ChatGPT: the thesis (1.5.0)

Owner feedback on the thesis ("A deep answer takes minutes. With ten chats open, the slow part is you…"): a dumb text; it must sell a meaning. Owner's meaning: the ChatGPT chat is (a) cheaper than Codex and (b) smarter than Codex, but it cannot work with your computer (CMDOP teaches it that) and cannot solve tasks on its own for long (about ten minutes at most, then someone has to push it and check it). For orchestration ten minutes is fine, and that is what chatgpt-auto solves.

Meanings:
1. ChatGPT is smarter than Codex. **Kept**: the reason to bring ChatGPT into a Claude Code or Codex workflow at all.
2. ChatGPT is cheaper than Codex. **Kept**: the second reason. Stated as the owner's claim, with no number.
3. Gap one: on its own ChatGPT cannot touch your computer; CMDOP gives it access. **Kept**.
4. Gap two: it stops after about ten minutes and waits; ChatGPT Auto puts Claude Code or Codex in charge, which checks each answer and sends the next task. **Kept**. The owner's point that ten-minute rounds suit orchestration is carried by "checks each answer and sends the next task": every round ends with a check.
Dropped: many chats at once (the pacing section says it), no API key (hero note), the send/wait mechanics (next section), the agent saving its own tokens (folded into "cheaper").

Variants, Claude (EN, 12): "ChatGPT is smarter than Codex and cheaper. It lacks two things: hands and stamina…", "The smartest, cheapest coder you have can't open a terminal and quits after ten minutes. That's ChatGPT…", "Pay for ChatGPT's brain, not for Codex tokens…", "Think in ChatGPT, work through Claude…", "ChatGPT is the better engineer and the cheaper one. It has no computer and no patience…" and others. RU (8): "ChatGPT умнее Codex и дешевле. Но у него нет рук и нет выдержки…", "ChatGPT умнее и дешевле Codex. Два но: …", "В чате ChatGPT думает глубже Codex и стоит дешевле…" and others. Variants with unprovable comparisons ("ten minutes of ChatGPT beats an hour of Codex") were dropped.

Variants, Codex (gpt-6.2-sol, high; 12 EN, 8 RU). Its picks: "ChatGPT can give you better answers for less than Codex. CMDOP gives ChatGPT access to your computer. ChatGPT Auto lets Claude Code or Codex check each answer and send the next prompt until the task is done." / "ChatGPT может лучше Codex разбираться в сложных задачах и обходиться дешевле…". Codex dropped the ten-minute limit as an overstated universal ceiling and hedged every claim with "can".

Winner, Claude's, built on the owner's "but": "ChatGPT is smarter than Codex and cheaper. But alone it can't touch your computer, and it stops after about ten minutes. CMDOP gives it your computer. ChatGPT Auto puts Claude Code or Codex in charge: your agent checks each answer and sends the next task." RU: "ChatGPT умнее Codex и дешевле. Но сам он не умеет работать с вашим компьютером и минут через десять останавливается. Доступ к компьютеру дает CMDOP. А ChatGPT Auto ставит над ним Claude Code или Codex: агент проверяет каждый ответ и дает следующую задачу."
Why: the claim, the two gaps and the tool for each gap, in that order, which is the owner's argument. Codex's versions listed the same parts without the "but", so the reader never sees why two tools are needed; "can" on every claim made the selling point read as a disclaimer. "About ten minutes" stays, worded as approximate, because it is the owner's observed limit and the reason an orchestrator is needed.
