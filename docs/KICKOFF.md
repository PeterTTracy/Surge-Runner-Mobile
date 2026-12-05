# Kickoff prompts for Claude Code

Paste one prompt per session. Start a fresh session for each.

## Session 1: get it under source control and split the file

```
Read CLAUDE.md and STATE.md.

1. If this folder is not a git repo yet, make it one and commit everything as "v0.5 handoff from Claude artifact".
2. Run bash tools/check.sh. If the golden replays fail on this clean checkout, re-baseline them once with node tools/sim.js golden --write and commit that on its own. Tell me if you had to.
3. Then do task 1 from STATE.md and nothing else: split index.html into source modules under src/ (rules and view kept apart, tunables tables in their own file, CSS and markup in their own files), with a small build script that emits a single index.html that behaves identically. No dependencies unless you ask me first.

Before you edit, tell me the files you plan to create and how the build will work. The goldens must match when you are done; that is how we know nothing changed. Do not rename functions, retune numbers or fix anything else on the way through. If you find a bug, write it in BUG_REPORT.md.

Finish by updating STATE.md and committing.
```

## Session 2: tools for tuning

```
Read CLAUDE.md and STATE.md.

Add two debug tools, both off by default and opened with a three-finger tap or the backquote key:
1. An overlay showing FPS, seed, game state, Surge, Heat, enemy count and cargo weight.
2. A tuning panel with sliders bound to the numbers in the T table, and a button that copies the changed values as JSON.

Also route the gameplay paths listed under "Known debts" item 2 through the seeded R(), so a run replays from its seed. That changes gameplay streams, so re-baseline the goldens in the same commit and say so.

View-side work must not change the goldens. Name the files you will touch first.
```

## Session 3 onward: tuning from playtest notes

Give Claude Code one problem per ask, written as a bug report (use the template in BUG_REPORT.md). For example:

```
The Ramp hold-out. At Surge 4 in the Tow Rig I die about half the time in the last three seconds. It feels like the swarm arrives all at once. Make the pressure build across the 12 seconds instead. Show me the balance numbers before and after.
```

## Later

`docs/ROADMAP.md` has the Divisions update, the art pipeline and the deploy step. Take them one piece at a time, and settle the open items in DECISIONS.md first.
