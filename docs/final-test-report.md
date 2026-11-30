# Final Test Report

**Project:** Student Task Management
**Course:** CSE2552 – Software Configuration Management
**Tested version:** `main` after the merge of PR-01 (CR-04), candidate for baseline v1.0.0
**Date:** 2026-11-30

| Test                     | Result |
| ------------------------ | ------ |
| Add task                 | PASS   |
| View task                | PASS   |
| Validation (CR-03)       | PASS   |
| Priority                 | PASS   |
| UI update (CR-02, CR-04) | PASS   |
| Existing features        | PASS   |

## Details

| ID   | Check                                                                               | Result |
| ---- | ----------------------------------------------------------------------------------- | ------ |
| F-01 | Page loads and the initial SCM records are listed on first run                      | PASS   |
| F-02 | A valid task can be added with a title, due date and priority (High / Medium / Low) | PASS   |
| F-03 | Tasks are listed with title, due date and a priority badge                          | PASS   |
| F-04 | Title shorter than 3 or longer than 80 characters is rejected                       | PASS   |
| F-05 | Duplicate active title is rejected, past due date is rejected                       | PASS   |
| F-06 | Overdue due dates of active tasks are shown in red                                  | PASS   |
| F-07 | Completing a task updates the summary and progress bar                              | PASS   |
| F-08 | All / Active / Completed filters work                                               | PASS   |
| F-09 | "Clear completed" removes completed tasks                                           | PASS   |
| F-10 | Deleting a task works                                                               | PASS   |
| F-11 | Tasks stay after reloading the page                                                 | PASS   |
| F-12 | Background image, translucent card and fade-in are shown (CR-04)                    | PASS   |
| F-13 | All text is readable over the background after the review fix (CR-04)               | PASS   |
| F-14 | Layout is correct on a narrow window                                                | PASS   |

## Regression

The conflict in `src/index.html` (CON-01) and the merge of PR-01 did not break any earlier feature. CR-01, CR-02, CR-03 and CR-04 all pass.

## Overall

**PASS** – the system is stable and approved for baseline v1.0.0.
