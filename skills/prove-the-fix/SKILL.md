---
name: prove-the-fix
description: Reproduce a reported software bug, verify a requested fix with the same check, and distinguish observed results from assumptions. Use for debugging or regression tests.
---

# Prove the fix

Define one observable failure. Record the input, the user's expected behavior and what actually happens. Resolve any ambiguity that would change the fix. A surprising result alone does not establish the intended behavior.

1. Find the shortest safe path to reproduce it with disposable data. Use the project's existing test command when available. Keep a record of existing failures and unrelated edits.
2. Add a focused regression check when in scope. Exercise the boundary where the bug appears. A test of a text formatter cannot establish that the download button uses it. For a UI-only issue, exact steps and a visible outcome can serve as the check.
3. Run the check before editing the implementation. Confirm it fails for the intended reason. If it passes, revisit the input or environment. If the fix is already present, describe the missing baseline and avoid undoing anyone's work to recreate it.
4. When asked to fix it, make the smallest coherent change. Run the same check again, then one nearby case that should stay unchanged and the relevant existing suite.
5. State the change, before and after observations, exact rerun steps, and any untested surface. If the user asked for diagnosis only, stop after reproducing and explaining the cause.

For example, a list accepts a spaces-only title. Try three spaces, expect zero rows and observe one blank row. After the fix, repeat the input and then add "A B" to make sure internal spaces survive. If the test exits on a missing dependency, the bug is still unverified.
