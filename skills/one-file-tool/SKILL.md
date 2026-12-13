---
name: one-file-tool
description: Build a portable offline browser utility delivered as one HTML file when the user wants a small tool that opens directly without a server or installation.
---

# One-file tool

Identify the single job, the input a person already has and the output they will take away. If a requirement depends on a shared database, protected credentials or live data, explain that dependency and agree on the offline boundary before claiming the feature works.

## Make the file portable

- Put styles, scripts and required assets in the HTML. Use system fonts and built-in browser APIs. Avoid remote assets, imports and requests to neighboring files. Test from a direct file open.
- Separate input reading, the calculation or formatter, and rendering. Keep the core function independent of the page so two small inputs can exercise it.
- Give each control a visible label. Make the primary action reachable by keyboard. Handle empty and malformed input without silently changing the meaning of a value.
- Render user text as text. Construct shared output from an explicit list of intended fields. Keep private fields out of the preview, clipboard output, downloads and print layout.
- State what survives a reload. If persistence is requested, handle unavailable storage and offer a portable backup for work that matters. Validate imports before replacing existing work.

## Test the promise

Open a copy away from the project folder. Use a normal input and one awkward input such as a long title, zero or literal HTML. Check a narrow window and keyboard navigation. Reopen the exported file and compare it with the preview. Try the fallback when clipboard access is denied. If a browser check is unavailable, name the gap.

For a seed packet label maker, a good first version takes plant and month, previews a label and prints only the label. A planning note belongs outside the print area.
