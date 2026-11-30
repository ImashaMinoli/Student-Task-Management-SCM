# Student Task Management

A simple web app for students to add, track and complete their tasks.

## Team Members

| Name | Role |
|------|------|
| Member 1 | Team Lead |
| Member 2 | SCM Lead |
| Member 3 | Reviewer |
| Member 4 | Developer |
| Member 3 | Tester |

## Features

- Add tasks with a due date and priority
- Mark tasks as completed
- Filter by All, Active or Completed
- Tasks are saved in the browser (localStorage)
- Overdue due dates are shown in red
- Input validation: title of 3 to 80 characters, no duplicate active tasks, no past due dates
- On first run, the list is pre-filled from `tests/initial-scm-records.js`

## Project Structure

```
StudentTaskManagement/
├── src/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── tests/
│   ├── test-cases.md
│   └── initial-scm-records.js
├── docs/
│   ├── scm-record.md
│   ├── change-request-01.md
│   ├── change-request-02.md
│   ├── change-request-03.md
│   └── conflict-01.md
├── .gitignore
└── README.md
```

## Branching Strategy

Feature-branch workflow. `main` is the stable version. Each change request is developed on its own branch (`feature/CR-02-ui-update`, `feature/CR-03-validation`) and merged into `main` after testing. See `docs/scm-record.md`.

## Current Development Status
CR-02 (UI update) and CR-03 (validation) are merged into `main`. Merge conflict CON-01 is resolved (see `docs/conflict-01.md`).
Version : 0.1.0 baseline plus CR-02 and CR-03 