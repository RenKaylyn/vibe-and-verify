---
name: share-the-pattern
description: Create a new teaching example from a private coding technique when someone wants to share a lesson, demo, or snippet while keeping the original project confidential.
---

# Share the pattern

Start with the smallest behavior a stranger could test. Describe it in one sentence without project nouns. If the useful part is itself a private rule or a distinctive combination of features, move up a level to a common technique. If that loses the point, explain the conflict privately and pause.

## Rebuild the example

- Work from a short description when it gives enough context. Limit any inspection to the authorized material needed to understand the behavior.
- Choose an unrelated setting. Invent the inputs, names, quantities, file layout and expected output independently. Swapping names in an existing fixture can leave revealing relationships intact.
- Write the example in a clean location, separate from the source history. Include a small success case and a counterexample that would expose a broken implementation. Run both when possible.
- Keep the public explanation self-contained. Leave out the origin story, rejected alternatives, private comparisons and links back to the source.

## Review what leaves

Inspect the actual files, including filenames, comments, hidden files, metadata, generated output and any commit identity or history that would travel with the package. Prefer an explicit list of files. Reopen the package separately and confirm it works without access to the source. Keep review notes outside it.

Report what was tested and what still needs a human judgment about disclosure. Keep the result local unless the user has authorized distribution.

## Example

Teach "only selected fields reach a download" with a fictional garden club. Export a plant's common name and sowing month. Give the record a private note plus an unexpected new field. Check the exact exported keys and values so a future field cannot silently slip in.
