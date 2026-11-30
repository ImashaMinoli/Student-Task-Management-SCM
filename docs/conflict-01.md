# Conflict Record

**Project:** Student Task Management
**Course:** CSE2552 – Software Configuration Management

Conflict ID: CON-01

Branches:
main (already containing `feature/CR-02-ui-update`)
feature/CR-03-validation

Affected File:
src/index.html

Cause:
Both branches modified the same lines in the same section of `src/index.html`: the opening `<form id="task-form">` tag and the `<input id="title">` field. CR-02 (Student A) gave the input a `title-input` class, a new placeholder and `autocomplete="off"`. CR-03 (Student B) added `novalidate` to the form and `minlength`/`maxlength` to the input. Git cannot decide which version to keep when two branches change the same lines, so the merge stopped with `CONFLICT (content): Merge conflict in src/index.html`.

Conflict Resolution:
The team reviewed both changes. They do not contradict each other, so both were kept. The resolved lines use the CR-02 class, placeholder and `autocomplete="off"`, together with the CR-03 `novalidate`, `minlength="3"` and `maxlength="80"`. The conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`) were removed, then `git add src/index.html` and `git commit` completed the merge.

Resolved Version:

```html
<form id="task-form" class="form" novalidate>
  <input
    type="text"
    id="title"
    class="title-input"
    placeholder="Add a new task"
    autocomplete="off"
    minlength="3"
    maxlength="80"
    required
  />
</form>
```

Resolved By:
P.R.S.D.Samarathunga and R.S.I.M.A.Sewwandi

Testing:
Completed

| Check                  | Result |
| ---------------------- | ------ |
| CR-02 UI               | PASS   |
| CR-03 Validation       | PASS   |
| Existing functionality | PASS   |
| Overall                | PASS   |

Status:
Resolved
