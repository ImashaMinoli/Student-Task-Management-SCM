# Test Cases

**Project:** Student Task Management
**Course:** CSE2552 – Software Configuration Management

## Existing functionality

| ID    | Test                                     | Expected                                                  | Status |
| ----- | ---------------------------------------- | --------------------------------------------------------- | ------ |
| TC-01 | Open `src/index.html`                    | Page loads, initial SCM records are listed on first run   | Pass   |
| TC-02 | Add a task                               | Task appears in the list, summary and progress bar update | Pass   |
| TC-03 | Tick a task                              | Task is marked done and the progress bar grows            | Pass   |
| TC-04 | Use the All / Active / Completed filters | Only matching tasks are shown                             | Pass   |
| TC-05 | Delete a task                            | Task is removed                                           | Pass   |
| TC-06 | Click "Clear completed" (CR-01)          | Completed tasks are removed                               | Pass   |
| TC-07 | Reload the page                          | Tasks are kept (localStorage)                             | Pass   |

## CR-02 UI update

| ID    | Test                                                                   | Expected                                                        | Status |
| ----- | ---------------------------------------------------------------------- | --------------------------------------------------------------- | ------ |
| TC-08 | Open the app                                                           | Card with a centred heading (card style changed again in CR-04) | Pass   |
| TC-09 | Add a task with a past due date (CR-03 turned off) or load an old task | Due date is shown in red                                        | Pass   |
| TC-10 | Tick the overdue task                                                  | Due date is no longer red                                       | Pass   |

## CR-03 Validation

| ID    | Test                                                 | Expected                              | Status |
| ----- | ---------------------------------------------------- | ------------------------------------- | ------ |
| TC-11 | Add a task with an empty, blank or 2-character title | Error shown, task not added           | Pass   |
| TC-12 | Add a task with a title longer than 80 characters    | Error shown, task not added           | Pass   |
| TC-13 | Add the same active title twice (any letter case)    | Second add rejected                   | Pass   |
| TC-14 | Choose a past due date                               | Error shown, task not added           | Pass   |
| TC-15 | Add a valid task                                     | Task added, error cleared, form reset | Pass   |

## CR-04 UI update

| ID    | Test                                                            | Expected                                                       | Status |
| ----- | --------------------------------------------------------------- | -------------------------------------------------------------- | ------ |
| TC-16 | Open the app                                                    | Background image fills the page and stays fixed when scrolling | Pass   |
| TC-17 | Open the app                                                    | Card is translucent with a blurred background                  | Pass   |
| TC-18 | Reload the page                                                 | Card fades in and slides up slightly                           | Pass   |
| TC-19 | Read all text on the card (heading, tasks, due dates, badges)   | Text is clearly readable over the background                   | Pass   |
| TC-20 | Make the window narrower than 520 px                            | Card fills the screen, layout stays correct                    | Pass   |
| TC-21 | Add, validate, complete, filter, delete, clear tasks and reload | Existing features (CR-01 to CR-03) still work                  | Pass   |

## Day 04 integration

| Check                                    | Result |
| ---------------------------------------- | ------ |
| After merging CR-02                      | PASS   |
| After resolving CON-01 and merging CR-03 | PASS   |

## Day 05 final test

| Check                       | Result |
| --------------------------- | ------ |
| After merging PR-01 (CR-04) | PASS   |
