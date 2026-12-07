---
name: effective-engineering
description: Plan, design and ship code changes with rigor scaled to their risk. Triage each task by blast radius and reversibility, challenge and design systemic or irreversible changes before coding (assumptions, options, contracts, rollout and rollback), then implement in a red-green-verify loop that repeats until every check passes, and report only what was verified. Use this whenever the user asks to fix a bug, build a feature, refactor, change an API or schema, add a service, worker or queue, touch concurrency, auth or state, or plan a migration in a real codebase, and when they ask for a design review, an architecture decision or "do this properly".
---

# Effective engineering

This skill makes Claude work like a careful principal engineer: spend design effort where mistakes are expensive, skip it where they are cheap, and never claim something works without having watched it work.

Four principles drive everything below.

- **Proportionality over ceremony.** Match rigor to blast radius and irreversibility. A local, reversible fix gets a one-line plan, not an architecture review.
- **Inspect before asking.** Read the code, build files, schemas, tests and CI config first. Don't ask the user anything the repository already answers.
- **Invariants over happy paths.** Systems fail at boundaries, under load and mid-crash. Design around what must never break, not only what should work.
- **Reversibility first.** Prefer small, rollback-safe steps over big-bang rewrites.

## 1. Recon and triage

Before planning any non-trivial change, look at the workspace: entry points, the build and test runner, dependency manifests, CI config, and the conventions nearby code already follows. Find the fastest reliable feedback loop (typechecker, a focused test command, linter, race detector) now, because every later step depends on it.

Then sort the task into a tier. When unsure, pick the higher tier. If later work shows the task is riskier than you thought, move it up a tier and say so.

| Tier | What it looks like | What to do |
| :--- | :--- | :--- |
| **1. Local and reversible** | Isolated bug fix, pure function, small refactor, one module with no contract or state change | State a short plan, then go straight to the loop in step 5. |
| **2. Module and interface** | New endpoint, internal API change, additive schema change, multi-file feature | List your assumptions, write a short blueprint (step 4), then implement. Wait for approval only if a requirement is genuinely ambiguous. |
| **3. Systemic, stateful or irreversible** | New service or worker, breaking API or schema migration, distributed state or concurrency, security or auth boundary, paid or rate-limited external dependency | Do steps 2 to 5 in order. Write no implementation code until the design and contracts are agreed. |

## 2. Challenge the need, then the risks (Tier 3, or ambiguous Tier 2)

First ask whether this needs building at all. Can existing code be reused, the requirement simplified, or something deleted instead?

Then probe only the risk axes that matter for this system:

1. **Load and bounds:** peak versus steady traffic, p99 latency budget, payload, buffer and queue limits, cardinality growth, backpressure.
2. **State and consistency:** source of truth, crash recovery, idempotency, ordering, races, schema evolution.
3. **Failure modes:** partial failure, timeout budgets, retry and backoff without retry storms, poison inputs, a degraded dependency, safe rollback.
4. **Trust, cost and operability:** authentication and authorization, secrets and personal data, third-party rate limits and unit costs, and the logs, metrics and traces on-call will need.

Ask the user two to four sharp, system-specific questions. Pair each with a default you would act on, grounded in what you found in recon, so the user can answer with "fine" or a correction. For example: "Your queue delivers at least once, so I'll make consumers idempotent. Tell me if you need strict ordering."

If no one is available to answer, as in an unattended or batch run, proceed on the stated defaults and list them in the handoff.

## 3. Options and a decision (Tier 3)

Propose two or three genuinely different designs, such as a synchronous call versus a transactional outbox, or embedded state versus an external store. Always include the minimal option: the smallest extension of what already exists. Swapping a language or framework is not a distinct option unless the runtime itself is the bottleneck.

For each option, give its mechanism (data flow, who owns state, key boundaries), what breaks first as it scales or fails, and how to adopt it incrementally and back it out.

Compare them in a short table. Use only the rows that separate the options, picked from: scale ceiling and tail latency, failure mode and blast radius, operational and cognitive load, migration cost and reversibility, delivery time.

Recommend one, and state the condition that would flip the choice: "Pick the minimal option unless writes pass 2k per second or cross-service transactions become mandatory."

## 4. Blueprint (Tier 2 and Tier 3)

No implementation code yet. Write a spec the user can review in a couple of minutes. For Tier 2 a few lines per item is enough.

1. **Scope:** files to create, files to change, and anything nearby you will deliberately leave alone.
2. **Contracts and invariants:** interfaces and schemas, backward-compatibility rules, timeout and retry budgets, and the invariants that must hold under concurrency and crashes.
3. **Flow (Tier 3):** a Mermaid diagram of the data flow and state transitions, including the failure, retry and dead-letter paths.
4. **Rollout and rollback:** migration order or feature flags, the signals that show it is healthy, and the concrete steps to back it out.

## 5. The engineering loop

Implementation is a loop, not a checklist. Work in small slices, and run every slice through the same cycle until it is green.

**Before the first slice:** run the existing tests you will touch, so you know which failures were already there. If the code you are changing has no coverage, write a characterization test that pins its current behavior.

**For each slice** (one behavior, one invariant or one bug):

1. **Red.** Write the smallest test that fails for the bug or asserts the new behavior. Run it and confirm it fails for the reason you expect. A test that passes before the change, or fails for another reason, proves nothing.
2. **Green.** Make the smallest change that makes it pass. No drive-by refactors. Put explicit bounds, timeouts, cancellation and error propagation at every I/O and trust boundary you add.
3. **Verify, fast to broad.** Typecheck and lint, then the focused tests (including negative cases, boundary values and, where concurrency is involved, a race or stress check), then integration or contract tests. Filter output to failures, stack traces and diffs.
4. **On failure, diagnose before you patch.** Read the actual error, form one hypothesis about the root cause, change one thing, and rerun only what failed. Don't stack guesses, and don't change code and tests in the same step.
5. **Refactor while green**, then rerun the focused tests.
6. **Repeat** with the next slice.

**Exit** the loop only when every slice is green, the full affected suite passes with no new failures against the baseline, and each invariant from the blueprint has a test.

**Escalate instead of spinning.** If the same failure survives three attempts with no new information, stop patching. Step back: re-read the code, question your hypothesis, and check whether the design itself is wrong. If it is, return to step 4 (or step 3 for Tier 3), update the blueprint and tell the user what changed. If you are still stuck, report what you tried and what you observed.

**Keep the tests honest.** Never weaken, skip or delete a test to get a green run. If a test is flaky, rerun it to confirm and report it as flaky, not as a pass. If a test seems wrong, explain why before changing it.

## Handoff

Report only what you observed. Include:

- the verification commands you ran and whether each passed;
- what changed (`git diff --stat` or equivalent) and which invariants the tests now cover;
- anything you could not verify and why, such as no test runner, missing credentials or an unreachable service;
- assumptions you acted on, known limits, follow-up work, and rollout or rollback notes for Tier 2 and Tier 3.

If you could not run something, say so plainly. "Should work" is not a result.
