![Vibe & Verify — Build together. Learn together. Verify together.](assets/banner.svg)

# Vibe & Verify

A community for people who build with AI. If you've ever watched an assistant announce “Fixed!” while the same bug stared back at you, you're in the right place.

**[Say hello](https://github.com/RenKaylyn/vibe-and-verify/discussions/2) · [Join the first challenge](https://github.com/RenKaylyn/vibe-and-verify/discussions/1) · [Ask for help](https://github.com/RenKaylyn/vibe-and-verify/discussions/categories/help-me-i-m-stuck)**

Bring a question, a half-finished tool or a test that surprised you. First-time builders and experienced developers are equally welcome. Use whichever assistant you like. Keep your private projects private.

## Challenge 01 · One tiny tool, one HTML file

Pick an everyday chore. Build a tiny offline tool for it, then try to break it. A dinner picker that accidentally serves a blank line makes a great entry. Share what happened in [the challenge thread](https://github.com/RenKaylyn/vibe-and-verify/discussions/1). You can also suggest a test for another builder.

[See the starter prompt and example checks](challenges/01-one-tiny-tool.md) · No deadline or code submission required.

## Find your corner

| Want to… | Join a discussion |
| --- | --- |
| Meet people and share progress | [Start Here](https://github.com/RenKaylyn/vibe-and-verify/discussions/categories/start-here) · [What Are You Building?](https://github.com/RenKaylyn/vibe-and-verify/discussions/categories/what-are-you-building) · [Small Wins](https://github.com/RenKaylyn/vibe-and-verify/discussions/categories/small-wins) |
| Solve a problem together | [Help Me, I’m Stuck](https://github.com/RenKaylyn/vibe-and-verify/discussions/categories/help-me-i-m-stuck) · [The AI Broke It](https://github.com/RenKaylyn/vibe-and-verify/discussions/categories/the-ai-broke-it) |
| Try a different approach | [Skills & Prompts](https://github.com/RenKaylyn/vibe-and-verify/discussions/categories/skills-prompts) · [Vibe Lab](https://github.com/RenKaylyn/vibe-and-verify/discussions/categories/vibe-lab) |
| Shape the next project | [Somebody Should Build This](https://github.com/RenKaylyn/vibe-and-verify/discussions/categories/somebody-should-build-this) · [Community Polls](https://github.com/RenKaylyn/vibe-and-verify/discussions/categories/community-polls) |

## Try the handoff tool

Save the next person a long scroll through your chat history, even when that person is you.

A useful session note can be three lines long.

> **Changed** — The reading list now trims titles on entry.<br>
> **Checked** — Three spaces added zero rows. “A B” added one.<br>
> **Next** — Import one blank title and one real title. Expect one row.

That last line gives the next person a place to start, even if the next person is you.

### Try it in a minute

1. Save [handoff.html](handoff.html) to your computer and open it in a browser. If you're looking at source code, download the raw file first.
2. Choose **Try an example**. Open the scratchpad and type `purple penguin`.
3. Choose **Download .md** and open the file. Look for the reading list check. Search for the penguin. Only the check should be there.

The page works offline and has no autosave. Copy or download the note before leaving. The four main fields go into the Markdown, including any links you type. Review the preview before sharing. The scratchpad stays visible on your screen, so keep it out of screenshots.

## Pick a skill

Each skill is a short set of instructions for a coding assistant. Open any link below and paste the instructions below the metadata into your chat, followed by your task. You can also copy a whole skill folder, including its `agents` directory, into your assistant's skills directory. For Codex, one typical location is `~/.codex/skills/`. Start a new session and try a prompt below.

| When you want to… | Skill and example prompt |
| --- | --- |
| Share a useful trick without revealing the project | [Share the Pattern](skills/share-the-pattern/SKILL.md) · “Use $share-the-pattern to teach selective export with a garden club example. Use invented records and check that a new field stays out.” |
| Make a tool someone can double-click | [One-File Tool](skills/one-file-tool/SKILL.md) · “Use $one-file-tool to make a reading list I can print. Keep my notes off the printout.” |
| Find out whether a fix worked | [Prove the Fix](skills/prove-the-fix/SKILL.md) · “Use $prove-the-fix on the blank rows in my reading list. Show me the failing input and rerun it after the change.” |
| Start tomorrow without rereading a chat | [Leave a Handoff](skills/leave-a-handoff/SKILL.md) · “Use $leave-a-handoff to tell me where to restart and what remains unchecked.” |

## Borrow the file layout

Keep long-lived project rules in [AGENTS.md](examples/AGENTS.example.md) and changing session notes in [RESUME.md](examples/RESUME.example.md). The examples use this tool as their subject. Adapt the parts that fit your project. Merge with any existing notes before saving.

## How the scratchpad stays out

The page builds the note from four named fields. If someone adds a fifth input to the page, it stays out of the note until someone deliberately includes it. The preview, copy button and download use the same formatter.

To check that behavior, run the following in this folder with Node.js 20 or newer. No package install is needed.

```sh
node --test handoff.test.mjs
```

The [tests](handoff.test.mjs) run the page's JavaScript with simulated browser controls. They check unexpected fields, blank input, example loading, clipboard fallback and the exact download text. For a browser check, try the penguin exercise, open print preview and repeat at a narrow window width.

## A rule for sharing

If someone can learn the trick from a fictional example, give them the fictional example. Start in a clean folder, invent the data, and include one test that would fail if the trick broke. Review the files and commit history that will actually travel with it.

## Help build the toolkit

[Check a printout](https://github.com/RenKaylyn/vibe-and-verify/issues/3), [write a short example](https://github.com/RenKaylyn/vibe-and-verify/issues/4) or [add a test](https://github.com/RenKaylyn/vibe-and-verify/issues/5). You can also [submit a skill, suggest an idea or report a problem](https://github.com/RenKaylyn/vibe-and-verify/issues/new/choose).

**Community credits** · [Meet the contributors](CONTRIBUTORS.md). We recognize testing, documentation, useful answers and code. Let us know if you'd like a public credit.

[How to contribute](CONTRIBUTING.md) · [Community guidelines](CODE_OF_CONDUCT.md) · [MIT license](LICENSE) · [Community logo](assets/logo.svg)

*Come for the vibes. Stay for the knowledge. Leave something useful behind.*
