# Change Request

**Project:** Student Task Management
**Course:** CSE2552 – Software Configuration Management

| Field                      | Details                                                                                                                                                                                                                         |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Change ID**              | CR-02                                                                                                                                                                                                                           |
| **Requested by**           | P.C.M.Kuruppuarachchi                                                                                                                                                                                                           |
| **Date**                   | 2026-11-30                                                                                                                                                                                                                      |
| **Description**            | Improve the user interface: remove the busy background image and animation, use a plain white card, centre the heading with CSS (instead of the `<center>` tag), make the task input larger, and show overdue due dates in red. |
| **Reason**                 | The background image made the text hard to read and the page slow to load. The deprecated `<center>` tag should not be used. Users could not see which tasks were overdue.                                                      |
| **Affected CIs**           | CI-01 Source code (`src/index.html`, `src/script.js`); CI-06 Stylesheet (`src/style.css`)                                                                                                                                       |
| **Impact**                 | Low. Visual changes only. No change to stored tasks (CI-07).                                                                                                                                                                    |
| **Priority**               | Medium                                                                                                                                                                                                                          |
| **Approval**               | Approved                                                                                                                                                                                                                        |
| **Implementation branch**  | `feature/CR-02-ui-update`                                                                                                                                                                                                       |
| **Implementation commits** | `feat: implement CR-02 UI update`, `feat: implement CR-02 overdue date highlight`                                                                                                                                               |
| **Testing result status**  | Pass                                                                                                                                                                                                                            |

## Test Results

| Test | Steps                                         | Expected                                                 | Status |
| ---- | --------------------------------------------- | -------------------------------------------------------- | ------ |
| T1   | Open the app                                  | Page loads with a plain white card and a centred heading | Pass   |
| T2   | Add a task with a past due date               | Due date is shown in red                                 | Pass   |
| T3   | Tick the overdue task as done                 | Due date is no longer red                                | Pass   |
| T4   | Add, complete, filter, delete and clear tasks | Existing features still work                             | Pass   |
