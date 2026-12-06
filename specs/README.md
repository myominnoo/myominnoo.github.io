# How to work with specs

The project spec is `project.md`. Each feature has its own spec file in this folder.

## Spec-driven development
1. Write a short spec before you write code. The spec states the goal, the scope, the acceptance checks, and what is out of scope.
2. Use one file for each feature (for example, `home.md`).
3. Get the user's approval of a spec before you build it.
4. Build only what the spec states. If the spec must change, update the spec first.
5. A task is done only when all acceptance checks pass.
6. Do not put sensitive information in a spec.

## Vertical slicing and tasks
1. Divide the work into major tasks. Divide each major task into small tasks.
2. Make each small task a vertical slice. It gives one working result from the top to the bottom (for example, one page with its data, style, and check).
3. Do not build a whole layer at one time (for example, all styles before any page).
4. Keep each small task small enough to finish, check, and review alone.
5. Keep the task list and its status in `TASKS.md`. Update it as you work.
