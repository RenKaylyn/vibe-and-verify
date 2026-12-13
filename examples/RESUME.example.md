# Next session

## Goal

Make a restart note that people can copy without including their scratchpad.

## Current state

The four main fields in `handoff.html` feed one formatter. The scratchpad sits outside that list.

## Verified or still unchecked

`node --test handoff.test.mjs` passed six checks with simulated controls. The actual browser print layout still needs a look.

## Next step

Open `handoff.html`, choose **Try an example**, then type “purple penguin” in the scratchpad. Open print preview. The reading list note should appear and the penguin should be absent.
