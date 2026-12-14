# Prompt Templates for AI Agents (Copilot, Codex, Antigravity)

Rule: one task, one branch, one commit. Always start with "Read AGENTS.md and docs/<relevant>.md first."

## Task template
```
Read AGENTS.md and docs/PERFORMANCE.md.
Task: <ID and title from docs/TASKS.md>
Files likely involved: <paths>
Constraints: do not change copy or event facts; no new dependencies.
First, write a 3-5 bullet plan and wait. Then implement.
Finish with: files changed, how you verified, before/after metrics, risks.
```

## Review template (run in a second agent)
```
Review the diff of this branch against AGENTS.md. List violations of the hard rules,
regressions on mobile (360px), accessibility problems, and unused code introduced.
Do not edit files.
```

## Bug template
```
Bug: <what happens>, on <device/viewport>, steps: <1,2,3>. Expected: <...>.
Find the root cause first and explain it. Propose the smallest fix. Do not refactor.
```

## Workflow
1. New branch per task. 2. Agent plans. 3. You approve the plan. 4. Agent implements.
5. You run build + test at 390 px and 1440 px. 6. A second agent reviews the diff. 7. Merge. 8. Log metrics.
Commit AGENTS.md changes whenever you learn a new rule (e.g. after an agent repeats a mistake).
