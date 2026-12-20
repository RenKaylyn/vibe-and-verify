# Prove the Fix — Timer Example

## Prompt

Use `$prove-the-fix` with a fictional timer that resets on each session start.

> Use `$prove-the-fix` to reproduce a timer that always returns 0 on restart. Show the failing input, the expected count, and verify a running timer stays unchanged.

## Made-up failure

- **Input:** Start a new timer session.
- **Expected:** Timer shows `1` (one second elapsed).
- **Actual:** Timer shows `0` — the bug. The timer never increments on a fresh start.

## Repeatable check

Run the timer twice:

1. **First run:** Start timer → observe `0` (fails).
2. **After fix:** Start timer → observe `1` (passes).
3. **Nearby case:** Run timer a second time without restarting → still shows `2` (incrementing works when not reset).

## Illustrative results

| Step | Before fix | After fix |
|------|-----------|-----------|
| Start new session | `0` | `1` |
| Run again (no reset) | `0` → stays `0` | `1` → `2` |

## Nearby case that should still work

- Timer running in the background continues counting without reset. Starting a new session does not interfere with an existing running timer.
