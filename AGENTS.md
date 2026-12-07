# AGENTS.md

## Handoff to another AI session
1. At the start of each session, read this file, then `TASKS.md`, then `specs/project.md`.
2. `TASKS.md` states the task list and the status. `specs/project.md` states the goal, the defaults, and the risks.
3. Before you stop, update the "Handoff note" in `TASKS.md`. State the current task, the last result, and any blocker.
4. Change the status of each task when you start it and when you finish it.
5. If the plan changes, update `specs/project.md` and `TASKS.md` in the same commit.
6. Do not put sensitive information in `TASKS.md` or in the specs.

## Report after every task
After each task, tell the user these three things. Use short lists.
1. **Done:** what you did, and which files changed.
2. **Where to check:** the file, page, URL, or command that shows the result.
3. **How to test:** the exact steps or commands, and the result that means success.

If a task has no test, say so and state why.

## Writing rule
Always write in ASD-STE100 Simplified Technical English.
This rule applies to all text you write for this repository:
- replies to the user
- website copy
- code comments
- commit messages
- documentation

## Rules for sentences
1. Use short sentences. Use 20 words or fewer in an instruction. Use 25 words or fewer in a description.
2. Use one instruction in each sentence.
3. Use the active voice.
4. Use the simple present tense for facts and the imperative for instructions.
5. Use the same word for the same thing. Do not use synonyms.
6. Use simple words. Do not use idioms or slang.
7. Use a list for steps that follow each other.
8. Start a warning or a caution before the step it applies to.

## Rules for the website
1. Do not use marketing language. Do not use calls to action such as "Buy now" or "Hire me today".
2. The website has two parts: Academic and Work. Give them equal weight.
3. Keep the Work part quiet. State facts and results only.

## Project rules
1. Do not use R, Quarto, or renv to build the website.
2. The old website (folder `00-superseded`) was deleted on 2026-12-06 at the user's request. Its files are in the Git history before that commit, and in the backup bundle `~/myominnoo.github.io-before-rewrite-2026-12-06.bundle`. Copy assets from there only when the user asks.
3. Do not use old website content unless the user asks.
4. Do not delete any file without approval.

## Confidential source: jobs directory
Path: `/Users/myominnoo/Documents/GitHub/jobs`

This directory holds the user's jobs, work, and job applications. It is confidential and sensitive.
1. Use it only as private background to understand the user's work. It is not website content.
2. Never copy, move, link, or quote its files into this repository.
3. Never put its names, employers, dates, numbers, or text in a commit, a commit message, or a file in this repository.
4. For the profile page, use only public knowledge and the user's CV.
5. Before you use any item from this directory on the website, ask the user to approve that item. Ask for each item. One approval does not cover other items.
6. If the user does not approve an item, do not use it.
7. Keep all sensitive notes local. Put them in a folder that `.gitignore` excludes (for example `.local/`).
8. Before each commit, check the staged files. Make sure they contain no sensitive information.

## Specs and tasks
Use spec-driven development and vertical slices. Do not write code before the user approves a spec.
Read `specs/README.md` for the full rules.

## Commit and push rules
1. After each small task, make a commit.
2. After each major task, make a commit and push.
3. Use one commit for one task. Write the commit message in ASD-STE100.
4. Work on the `redesign` branch. Do not push to `main` until the user approves the merge.
5. Never commit sensitive information, secrets, or the `.local/` folder.
6. Do not use `git add -A` or `git add .`. Add files by name, so that no sensitive file enters a commit.
7. If a check shows sensitive information in a staged file, stop. Remove it from the stage and tell the user.
8. Ask the user before you make any other commit or push that these rules do not cover.
