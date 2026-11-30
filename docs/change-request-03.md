# Change Request

**Project:** Student Task Management
**Course:** CSE2552 – Software Configuration Management

| Field                      | Details                                                                                                                                                                                                   |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Change ID**              | CR-03                                                                                                                                                                                                     |
| **Requested by**           | P.R.S.D. Samarathunga                                                                                                                                                                                     |
| **Date**                   | 2026-11-30                                                                                                                                                                                                |
| **Description**            | Add task validation. A new task must have a title of 3 to 80 characters, must not duplicate an active task (case-insensitive), and must not have a due date in the past. Errors are shown below the form. |
| **Reason**                 | Users could add empty-looking, duplicate or already-overdue tasks, which made the list unreliable.                                                                                                        |
| **Affected CIs**           | CI-01 Source code (`src/index.html`, `src/script.js`); CI-06 Stylesheet (`src/style.css`)                                                                                                                 |
| **Impact**                 | Low–Medium. Changes the add-task flow only. Stored tasks (CI-07) are unchanged. Edits the same task input in `index.html` as CR-02 (see CON-01).                                                          |
| **Priority**               | Medium                                                                                                                                                                                                    |
| **Approval**               | Approved                                                                                                                                                                                                  |
| **Implementation branch**  | `feature/CR-03-validation`                                                                                                                                                                                |
| **Implementation commits** | `feat: implement CR-03 task validation`                                                                                                                                                                   |
| **Testing result status**  | Pass                                                                                                                                                                                                      |

## Test Results

| Test | Steps                                                   | Expected                              | Status |
| ---- | ------------------------------------------------------- | ------------------------------------- | ------ |
| T1   | Submit with an empty or 2-character title               | Error message shown, task not added   | Pass   |
| T2   | Submit with a title longer than 80 characters           | Error message shown, task not added   | Pass   |
| T3   | Add the same active title twice (different letter case) | Second add rejected                   | Pass   |
| T4   | Choose a past due date                                  | Error message shown, task not added   | Pass   |
| T5   | Add a valid task                                        | Task added, error cleared, form reset | Pass   |
