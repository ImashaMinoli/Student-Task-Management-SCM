# Test Cases

**Project:** Student Task Management
**Course:** CSE2552 – Software Configuration Management

## Existing functionality

| ID | Test | Expected | Status |
|----|------|----------|--------|
| TC-01 | Open `src/index.html` | Page loads, initial SCM records are listed on first run | Pass |
| TC-02 | Add a task | Task appears in the list, summary and progress bar update | Pass |
| TC-03 | Tick a task | Task is marked done and the progress bar grows | Pass |
| TC-04 | Use the All / Active / Completed filters | Only matching tasks are shown | Pass |
| TC-05 | Delete a task | Task is removed | Pass |
| TC-06 | Click "Clear completed" (CR-01) | Completed tasks are removed | Pass |
| TC-07 | Reload the page | Tasks are kept (localStorage) | Pass |

## CR-02 UI update

| ID | Test | Expected | Status |
|----|------|----------|--------|
| TC-08 | Open the app | Plain white card, centred heading | Pass |
| TC-09 | Add a task with a past due date (CR-03 turned off) or load an old task | Due date is shown in red | Pass |
| TC-10 | Tick the overdue task | Due date is no longer red | Pass |

## CR-03 Validation

| ID | Test | Expected | Status |
|----|------|----------|--------|
| TC-11 | Add a task with an empty, blank or 2-character title | Error shown, task not added | Pass |
| TC-12 | Add a task with a title longer than 80 characters | Error shown, task not added | Pass |
| TC-13 | Add the same active title twice (any letter case) | Second add rejected | Pass |
| TC-14 | Choose a past due date | Error shown, task not added | Pass |
| TC-15 | Add a valid task | Task added, error cleared, form reset | Pass |

## Day 04 integration

| Check | Result |
|-------|--------|
| After merging CR-02 | PASS |
| After resolving CON-01 and merging CR-03 | PASS |
