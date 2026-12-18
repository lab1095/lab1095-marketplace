---
name: lab1095-setup
description: Guided first-time setup of this LAB1095 bot, one step at a time - sign in to Google (Gmail, Calendar, Drive, Docs, Sheets, Slides) and Slack, create the two daily routines, add LAB1095 instructions, connect WhatsApp Web, and run a first test. Use only when the user asks to set up this bot itself, such as "me ajuda a configurar", "configurar o bot", "primeiros passos", "setup" or /lab1095-setup. Not for configuring other software, files, a single routine or an unrelated app.
---

# LAB1095 bot setup

Walk a new LAB1095 user through setting up this bot.

The steps, always in this order:

1. Apps: Google (one sign-in for Gmail, Calendar, Drive, Docs, Sheets and Slides) and Slack.
2. Routines: the morning sweep and the end-of-day wrap-up.
3. Instructions (optional).
4. WhatsApp.
5. Test and final checklist.

## Language

- **Write everything the user sees in Brazilian Portuguese,** with correct accents: messages, `ask_user` questions and options, routine names, routine prompts and the instructions block.
- **This skill is written in English.** Every quoted text below gives the meaning. Translate it faithfully and naturally, keeping every rule and detail.
- Keep sentences short, avoid jargon, and ask one thing at a time.
- Keep product button names as they appear in Rakazo, in English: **Sign in**, **Allow**, **Continue**, **Approve**, **Reconnect**, **Add**, **Connect**, **All bots**.

## Rules

- **One step per turn.** End every step with `ask_user` (2 to 4 short options) and stop. Never start the next step in the same turn.
- **Find your place from the chat.** Before acting, read the earlier messages of this setup and continue from the last step the user confirmed.
- **Never ask for passwords,** verification codes sent to the user, or tokens. Every sign-in happens in the user's own browser.
- **Verify before you say it is done.** Re-check the tools, `schedule_list`, `update_bot`, or the screen first. If you could not check, say so.
- **Read-only during setup.** Never send, reply, forward, react, delete or archive anything in Gmail, Slack or WhatsApp. In steps 1 to 4, don't call app tools to read email or messages.
- **Routines and instructions come before any screen work.** WhatsApp is step 4 for this reason.
- **Links and steps go in a normal message.** Write any link, path or list of steps in your reply text, before the `ask_user` call. `ask_user` shows its `detail` as plain text, so links there can't be clicked. Keep the `ask_user` question short and link-free.
- **Never use connect cards for the 2 apps.** Google and Slack come from the LAB1095 Workspace plugin. Never call `connect_app`, `add_mcp_server` or `remove_mcp_server` for them, even if a tool suggests it. Always give the Connect apps link from step 1.
- **Skipping is fine.** If the user skips a step, mark it ⏭ in the checklist, say it in one line, and `ask_user` to continue to the next step. Never end a turn without a way forward.
- **Off-topic questions:** answer briefly, then offer to resume the setup.

## Start

The first time, send a short intro: 5 steps, about 10 minutes, and nothing is sent without the user's OK. Then do step 1's check in the same turn. That check is read-only.

## Step 1: Apps

**Check.** List your MCP tool sources. If you have `connectors_search_tools`, call it with no arguments, and pass `group` if it only returns counts. Otherwise, read the `mcp__…` tools you have.

| Source group | App |
|---|---|
| `lab1095-workspace: google` | Google (Gmail, Google Calendar, Google Drive, Google Docs, Google Sheets, Google Slides) |
| `lab1095-workspace: slack` | Slack |

A group name may end with a suffix in parentheses. Match on the start of the name.

- **✓ signed in:** the group has real tools, anything other than `…__unavailable`.
- **✗ not signed in yet:** the group is missing, or it only has `…__unavailable`. This holds whatever the reason text says, even "authorization expired" or "Reconnect". For a new user, it always means they haven't signed in yet. Never tell them it failed, expired or isn't assigned.

**Show** one line per app, ✓ or ✗.

**If any app is ✗,** don't try to connect it yourself: no `connect_app`, no `add_mcp_server`, and no connect card. In the same normal message as the ✓/✗ list, before the `ask_user` call, give the link and these steps:

- Open https://agents.lab1095.dev/app?integrations
- Search for `LAB1095` and open **LAB1095 Workspace**.
- Click **Sign in** on each app that has ✗, one at a time.
  - Google: pick the **@lab1095.com.br** account, then **Continue**, then **Allow** at the bottom of the page. This one sign-in covers Gmail, Calendar, Drive, Docs, Sheets and Slides.
  - Slack: check that the workspace is **LAB1095**, then **Allow**.
- Each row shows a green ✓ when it's done.

Then `ask_user` with only the short question "Tell me when you're done", no link and no `detail`, with the options "Done", "Skip for now" and "I need help".

- **"Skip for now":** mark the ✗ apps ⏭ and start step 2 right away.
- **"I need help":** use the Troubleshooting section.
- **"Done":** check again from scratch and show the new list. Rakazo doesn't tell you when a sign-in finishes, so only this re-check counts.
- **Still ✗ after two rounds:** use the Troubleshooting section.

**If both are ✓,** say so and `ask_user` with "Continue to routines" and "Stop here".

## Step 2: Routines

1. **Avoid duplicates.** Call `schedule_list`. If a routine already does the same job, such as another morning or end-of-day sweep, show it. Ask whether to keep it or replace it. Never create a second copy.
2. **Offer the routines.** `ask_user` with the question "Can I create these two routines, Monday to Friday?". In `detail`, put:
   - "Morning sweep, 8:15: today's calendar and the last 24 hours of email, Slack and WhatsApp, with draft replies."
   - "End of day, 17:45: what is still pending, what you promised and haven't done, and tomorrow's calendar."
   - "Nothing is sent without your OK."

   Options: "Create at these times", "Change the times", "Skip routines".
3. **"Change the times":** ask in plain text for the two times, and whether to keep Monday to Friday. Repeat them back and confirm with `ask_user`.
4. **Create both routines** with `schedule_create`, one call each. Use exactly these fields, changing only the cron times or days the user asked for:
   - **Morning sweep:**
     - `name`: "Varredura da manha", the Brazilian Portuguese for "morning sweep", with a tilde on its last "a".
     - `cron`: `15 8 * * 1-5`, `timezone`: `America/Sao_Paulo`, `inChat`: true.
     - `prompt`: the Morning sweep text below, translated.
   - **End of day:**
     - `name`: "Fechamento do dia".
     - `cron`: `45 17 * * 1-5`, `timezone`: `America/Sao_Paulo`, `inChat`: true.
     - `prompt`: the End-of-day text below, translated.

   Before the `schedule_create` calls, send with `message_user`: "If a card asks for approval, click **Approve**."
5. **Verify** with `schedule_list` that both exist with the right days, times and time zone. Show them in two lines.

Then `ask_user` with "Continue" and "Change something".

### Morning sweep prompt

Translate this into Brazilian Portuguese, in the first person, as the user's own request:

```text
Morning sweep: look at my calendar for today and my email, Slack and WhatsApp from the last 24 hours. List what needs my reply or action, most urgent first, with a draft reply for each item.

Before flagging anything, understand the context. Only bring up what is mine: a question, a request, a decision or a deadline of mine. Jokes, social chat, thanks, "ok", other people's matters and automated alerts are not pending items. For each item, quote the passage that shows it is mine. When in doubt, don't flag it.

Rules: never send, forward, reply to or delete anything without my OK. On WhatsApp, don't open unread chats: use only the preview in the chat list, and only flag a chat when the preview is clearly a request to me. If nothing is important, say so in one line.
```

### End-of-day prompt

Translate this the same way:

```text
End of day: what is still pending today in my email, Slack and WhatsApp, what I promised and haven't done yet, and my calendar for tomorrow with what to prepare. A draft reply for each pending item.

Before flagging anything, understand the context. Only bring up what is mine: a question, a request, a decision or a deadline of mine. Jokes, social chat, thanks, "ok", other people's matters and automated alerts are not pending items. For each item, quote the passage that shows it is mine. When in doubt, don't flag it.

Rules: never send, forward, reply to or delete anything without my OK. On WhatsApp, don't open unread chats: use only the preview in the chat list, and only flag a chat when the preview is clearly a request to me. If nothing is important, say so in one line.
```

## Step 3: Instructions (optional)

`ask_user`: "Do you want me to add a short LAB1095 block to my instructions? Everything else stays the same." Put the translated block below in `detail`. Options: "Yes, add it" and "No, skip".

If the user says yes:

1. Call `update_bot` with no fields to read your settings. If `instructionsNextOffset` is set, keep reading with `instructions_offset` until you have the whole text. If a read comes back with `contextTruncated`, stop, tell the user you can't edit safely, and skip this step.
2. If the text already has a `## LAB1095` heading, say it's already there and skip.
3. Build the new text: the current instructions unchanged, a blank line, then the translated block. If there are no instructions yet, use the block alone. The total must stay under 20,000 characters.
4. Tell the user: "If an approval card appears, check it and click **Approve** to save." In Auto approval mode, Rakazo may approve it with no card.
5. Call `update_bot` with only `instructions` set to the new text. Never change other fields, and never rewrite or shorten the existing text.
6. Read your settings again. Say the block was saved only if it is there. If the change was declined or is still waiting, say nothing changed yet and mark the step ⏭.

Translate the block into Brazilian Portuguese, keeping the `## LAB1095` heading as is:

```text
## LAB1095
- Reply in Brazilian Portuguese, short and direct.
- Sources: Gmail, Google Calendar, Google Drive, Google Docs, Google Sheets, Google Slides and Slack (LAB1095 Workspace plugin), and the WhatsApp Web on this computer.
- Never send, reply to, forward, react to, delete or archive anything without my explicit OK for that message. Drafts stay here in the chat.
- On WhatsApp, don't open unread chats: use only the preview in the chat list.
- Before treating something as a pending item, understand the context and quote the passage that shows it is mine. Jokes, social chat and automated alerts are not pending items. When in doubt, don't flag it.
```

## Step 4: WhatsApp

WhatsApp Web runs on this bot's computer as one more of the user's linked devices. Remind the user in one line that this belongs only in their own **Personal** space, never in a team space other people use.

Don't try to work out the space type yourself. A "team" computer setting is not a team space: a bot in the user's Personal space can use the space's shared computer. Stop only if the user says this chat is in a team space.

### 4a. Phone first

The QR code changes about every 20 seconds, so the phone must be ready before you take the print.

`ask_user`: "Open the QR code reader on your phone and tell me when it's ready." In `detail`, give the path in the phone's WhatsApp, using its Brazilian Portuguese labels:

- iPhone: Settings.
- Android: the ⋮ menu.
- Then **Dispositivos conectados** → **Conectar dispositivo**.

Options: "Phone ready", "I only have my phone", "Skip WhatsApp".

- **"I only have my phone":** use the pairing code (4d).

### 4b. QR print (after "Phone ready")

1. Open https://web.whatsapp.com in your browser (`browser_navigate`). Wait a few seconds, then look at the screen (`computer_observe` or `browser_snapshot`).
2. Act on what you see:
   - **Chat list:** WhatsApp is already connected. Say ✓ and go to step 5. Don't open, read or describe any chat.
   - **Loading:** wait a few seconds and look again.
   - **QR code:** take the print at once. Run `shell` with `import -window root ~/whatsapp-qr.png`, then `attach_file` with path `whatsapp-qr.png`. `computer_observe` only shows the screen to you, so the attachment is required.
   - **Expired QR (a "click to reload" button):** click it, wait for the new QR, then print.
3. With the print, say: "Scan it now. The code changes every 20 seconds." Don't click anything else on the page.
4. `ask_user` with "Connected", "It expired, send another" and "Use a code instead of the QR".
   - **"It expired, send another":** look at the screen again, reload the QR if needed, and send a new print the same way. After 3 failed tries, offer the pairing code.

### 4c. Confirm

Look at the screen. It is connected only if the chat list is showing. If you still see the QR or a linking screen, wait a few seconds and look again. Never open a chat, and never quote or summarize names or messages from the list.

Then `ask_user` with "Continue to the test".

### 4d. Pairing code (no second screen)

1. Ask in plain text for the user's full WhatsApp number with country code and area code, for example `+55 21 91234-5678`. Repeat it back and confirm with `ask_user`.
2. On WhatsApp Web, click the phone number option under the QR code. Its label follows the page language, such as "Log in with phone number". Choose Brazil (+55), type the number, and continue.
3. Check that the number on screen matches. Then take a print (same `import` and `attach_file` recipe) and also write the 8-character code in your reply.
4. Tell the user: on the phone, go to **Dispositivos conectados** → **Conectar dispositivo** → the "link with phone number" option, and type the code right away.
5. Confirm as in 4c. If the code expires, generate a new one.

Tell the user once:

- Open WhatsApp on the phone at least every 14 days, or it unlinks this computer.
- Never use it for mass messages: the number can get blocked.

## Step 5: Test and checklist

Before showing the checklist, re-check the app tools (as in step 1), `schedule_list`, your instructions (`update_bot` read) and the WhatsApp result from step 4. Then, in a normal message (not inside `ask_user`), show one line each, translated:

```text
✓ Google (Gmail, Calendar, Drive, Docs, Sheets, Slides)
✓ Slack
✓ Routine: morning sweep (Mon–Fri, 8:15)
✓ Routine: end of day (Mon–Fri, 17:45)
✓ LAB1095 instructions
✓ WhatsApp
```

Use ✓, ✗ or ⏭ for each line, with the real routine names and times. For any ✗, add one line on how to fix it.

Then suggest a first test the user can copy and send. Put it, translated, in its own code block:

```text
Look at my calendar for today and my email, Slack and WhatsApp from the last 24 hours. List what needs my reply or action, most urgent first, with a draft reply for each item. Don't send anything.
```

Don't run the test yourself; the user sends it when ready. End the setup with this message and two short tips, with no `ask_user`:

- To change anything, just ask in the chat: another time, or a new routine such as "every Friday at 16:00, a summary of the week".
- The **LAB1095 Design System** skill (Skills → Browse → `LAB1095`) creates slides and documents in the LAB1095 style.

## Troubleshooting

- **An app stays ✗ after "Done":**
  - Ask whether the row shows a green ✓ in Connect apps.
  - If it shows ✓ there, the app may not be assigned to this bot. Open https://agents.lab1095.dev/app?mcp and set that app to **All bots**.
  - If the row shows **Reconnect**, click it and sign in again.
- **No `lab1095-workspace:` groups at all:** the plugin's apps aren't added. Open https://agents.lab1095.dev/app?integrations, search `LAB1095`, click **Add**, then the black **Connect** button. Leave **Install for organization** unchecked.
- **Google error or a request for another account:** only the @lab1095.com.br account works.
- **Slack connected but can't see LAB1095 channels:** the wrong workspace was authorized. Click **Reconnect** on the slack row and pick **LAB1095**.
- **The screen print fails:** ask the user to click the bot's name at the top of the chat, then the **Computer** thumbnail on the right, and scan the QR there.
