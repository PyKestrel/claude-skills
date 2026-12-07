# effective-engineering

A Claude Code skill that makes Claude plan, design and ship code changes like a careful principal engineer: design effort goes where mistakes are expensive, and nothing is called done until it has been seen to work.

- **Triage:** recon the repo first, then sort the task into three tiers by blast radius and reversibility. A local fix gets a one-line plan; a breaking migration gets a full design.
- **Challenge and design (Tier 3):** question whether to build at all, probe only the risk axes that matter (load, state, failure, trust and cost), and ask two to four questions, each with a default. Then compare two or three distinct options, always including the minimal one, and name the condition that would flip the choice.
- **Blueprint (Tier 2 and 3):** scope, contracts and invariants, a failure-path diagram for Tier 3, and rollout and rollback.
- **The engineering loop:** small slices, each run red, green, verify, diagnose, refactor, and repeated until every slice is green and every invariant has a test. After three failed attempts on the same failure, it stops patching and re-examines the design.
- **Handoff:** the commands run and their results, what changed, and what could not be verified.

## Install

```bash
claude plugin marketplace add PyKestrel/claude-skills
claude plugin install effective-engineering@ariel-skills
```

## Use

Ask for engineering work in any repository ("fix this race in the job runner", "add a webhook endpoint", "plan the move to the new orders schema"). The skill also triggers on `/effective-engineering:effective-engineering`.
