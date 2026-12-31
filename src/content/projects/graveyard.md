---
title: Graveyard
description: A command-line tool that archives old GitHub repos before deleting them.
date: 2026-03-23
code: https://github.com/mistervaibhav/graveyard
---

Pick the repos you no longer want, and Graveyard saves a snapshot of each one, plus a bundle of its full git history, into a single archive repo. Then it deletes the originals.

Run it with `--dry-run` to see what would happen first, or `--keep-remote` to archive without deleting.
