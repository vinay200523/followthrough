# FollowThrough
A browser-only workflow prototype that checks whether a pasted update changes a pending follow-up. This is not a live AI assistant, email connector, scheduler or financial verification tool.

Open dist/index.html, load the invoice example, choose Check update, and either close the follow-up after verifying it or keep it open. Only the human can close it. Try replacing the update with "Payment was not sent" and see that it stays open.

Run the rule/state tests with `node --test test.js`.

## Privacy and next step
The demo runs offline and holds text in memory only. Feed it sample messages, not sensitive mail. The matcher is a small English heuristic for the demonstrated phrases, not general intent detection, and assumes the user chose the correct conversation. Real Gmail import, external AI, and delivery of reminders are not implemented. Before adding them, request separate consent. Gmail's read-only OAuth grant may cover the inbox even if FollowThrough only fetches a user-selected thread. Keep raw mail and tokens out of public source, and treat email contents as untrusted data.

## Using the follow-up board

- Add several follow-ups with distinct titles and dates. Pick one from the board before pasting an update from its conversation.
- **Due or overdue** uses your browser's date and excludes closed work. **Needs verification** shows claims you have not accepted or dismissed.
- **Remember titles, dates and closed status on this device** is optional and off on first use. Turning it off erases the saved board. Email text, update history and pending verification evidence never go in device storage. A pending review becomes waiting when restored, so you can reassess with the original evidence.
- Do not copy real private messages into the sample deployment. Nothing leaves the app for an AI, mailbox, calendar or notification service.

## Live demo

Try the [public FollowThrough demo](https://followthrough.eloquentkayak128.chatgpt.site) with sample text. No inbox connection, background reminders, or live AI model is included.

## License

MIT. See LICENSE.
