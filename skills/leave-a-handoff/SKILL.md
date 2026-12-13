---
name: leave-a-handoff
description: Write a short restart note for a coding session when the user wants to pause, transfer work, or give another agent enough context to continue.
---

# Leave a handoff

Write for a fresh session with access to the same project and no chat history. Use the project's existing handoff location when asked to update it. Otherwise provide the note inline unless the user requested a file. Keep durable project instructions separate from temporary progress.

- Start with the outcome the user wants. Identify the smallest relevant file or entry point using relative paths.
- Check current work against the last reported state. Distinguish saved work, uncommitted edits and plans. If the code changed after the last test, say what the earlier result covered.
- Give a repeatable check and its observed result. Mark an unrun check clearly. State what someone should see, including any known failure.
- End with one concrete next move and a way to tell when it succeeds. Preserve any open decision or constraint that would change that move. A proposed step does not authorize a release or a new feature.
- Remove copied logs, identifying paths, private links and credentials. For a public audience, use fictional examples and omit sensitive context entirely.

Read the note once as a stranger. Could you start without guessing which command, screen or file matters? Cut the rest.

## Example

**Goal** — Prevent empty titles in the reading list in `index.html`.

**Current state** — The form trims typed titles. The import path is still unchecked.

**Verified** — Opened the file, added three spaces and saw the count stay at zero. Adding "A B" raised it to one.

**Next** — Import a disposable list with one blank and one valid title. Check that only the valid row appears.
