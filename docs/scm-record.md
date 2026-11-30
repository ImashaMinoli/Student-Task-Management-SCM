# SCM Record

**Project:** Student Task Management
**Course:** CSE2552 – Software Configuration Management
**Practical:** Day 02 – Day 05

## Configuration Items

| CI ID | Configuration Item                                        | Type          | Owner     | Version/Status |
| ----- | --------------------------------------------------------- | ------------- | --------- | -------------- |
| CI-01 | Source code (`src/index.html`, `src/script.js`)           | Software      | Team      | v1.0           |
| CI-02 | README                                                    | Documentation | Team      | v1.0           |
| CI-03 | SCM record                                                | Documentation | SCM Lead  | v1.0           |
| CI-04 | Test cases (`tests/test-cases.md`)                        | Test artifact | Reviewer  | v1.0           |
| CI-05 | Build/configuration files (`.gitignore`)                  | Configuration | Developer | v0.1           |
| CI-06 | Stylesheet (`src/style.css`)                              | Software      | Developer | v1.0           |
| CI-07 | Task data (browser localStorage key `student-tasks`)      | Data          | Developer | v0.1           |
| CI-08 | Initial SCM records (`tests/initial-scm-records.js`)      | Data          | SCM Lead  | v0.1           |
| CI-09 | Change requests (`docs/change-request-01.md` to `-04.md`) | Documentation | SCM Lead  | v1.0           |
| CI-10 | Conflict record (`docs/conflict-01.md`)                   | Documentation | SCM Lead  | v1.0           |
| CI-11 | Final test report (`docs/final-test-report.md`)           | Test artifact | Reviewer  | v1.0           |

## Baseline:

Baseline ID: BL-01
Version: V0.1.0
Date: 2026-11-02
Include Changes: CR-01
Status: Approved

## Change Log

| Change ID | Description                                                           | Branch                            | Status                                      |
| --------- | --------------------------------------------------------------------- | --------------------------------- | ------------------------------------------- |
| CR-01     | Add "Clear completed" button                                          | main                              | Merged (BL-01)                              |
| CR-02     | UI update: plain card layout, centred heading, overdue date highlight | `feature/CR-02-ui-update`         | Merged into main                            |
| CR-03     | Task validation: title length, duplicate title, past due date         | `feature/CR-03-validation`        | Merged into main (conflict CON-01 resolved) |
| CR-04     | UI update: background image and glass-style card                      | `feature/CR-04-final-improvement` | Merged into main through PR-01              |

## Integration Records

**Day 04 – Task 06, after merging CR-02 into main**

Integration Test:
PASS

- Page loads: PASS
- UI works: PASS
- Existing functionality (add, complete, filter, delete, clear completed): PASS

**Day 04 – Task 11, after resolving CON-01 and merging CR-03 into main**

Conflict Resolution Test
CR-02 UI: PASS
CR-03 Validation: PASS
Existing functionality: PASS
Overall: PASS

Conflict record: `docs/conflict-01.md`

**Day 05 – Task 11, final testing after merging PR-01 (CR-04)**

Final Test: PASS (see `docs/final-test-report.md`)

## Pull Requests

| PR ID | Title                                                    | Branch                                        | Developer             | Review                                                                             | Result                                                          |
| ----- | -------------------------------------------------------- | --------------------------------------------- | --------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| PR-01 | CR-04: UI update - background image and glass-style card | `feature/CR-04-final-improvement` into `main` | P.R.S.D. Samarathunga | Reviewed by a team member other than the developer; comment about text readability | Fixed in `fix: address CR-04 review feedback`, approved, merged |

## Final Baseline

Baseline ID: BL-02
Version: v1.0.0
Date: 2026-11-30
Changes Included:
CR-01
CR-02
CR-03
CR-04

Branches:
main
feature/CR-02-ui-update
feature/CR-03-validation
feature/CR-04-final-improvement

Conflicts:
CON-01

Pull Requests:
PR-01

Final Status:
Approved

Git tag: `v1.0.0` ("Final SCM practical baseline")

## Branching Strategy

The team uses a **feature-branch workflow**. Nobody implements a change directly on `main`. Each change request gets its own short-lived branch, and it is merged into `main` only after it is finished and tested.

**Why this approach for this project:**

- The team is small (two developers working at the same time), so a full Git Flow with `develop` and `release` branches would add work without benefit.
- Each change request (CR-02, CR-03) is independent, so it maps cleanly to one branch.
- `main` always stays stable and runnable, which gives us a safe baseline for tagging in the next practical.
- It is not trunk-based development, because the changes are not tiny enough to commit straight to `main` many times a day.

| Branch                     | Purpose                         |
| -------------------------- | ------------------------------- |
| `main`                     | Stable integrated version.      |
| `feature/CR-02-ui-update`  | UI development (CR-02).         |
| `feature/CR-03-validation` | Validation development (CR-03). |

**Rules:**

- Branch names use `feature/<change-id>-<short-name>`.
- Commit small logical changes and put the change ID in the commit message (for example `feat: implement CR-02 UI update`).
- Merge into `main` with `git merge`, then test the application again.
