---
name: merge-with-checks
description: Use when local work must ship through a pull request, the base might be main or master, the tree is dirty, a pull request may already exist, or checks must be green before any merge
---

# Merge with checks

## Overview

Ship local work through one pull request into the remote production branch. The goal is that every CI check has passed before that pull request is merged.

**Announce at start:** "I'm using the merge-with-checks skill to ship this work."

Deepak (`senior-platform-engineer`) is the only agent who runs this workflow. Commit, push, or merge only when the founder asked. Do not merge from the local checkout. Do not force-push. Do not merge while any check is pending, failing, or missing.

## Success criteria

Done only when all of these are true:

- The local production branch points at the same commit as `origin/<production>`.
- The work is on a different local branch, and that branch is pushed to GitHub.
- Exactly one open pull request targets `<production>`.
- Every CI check on that pull request has completed with a passing conclusion. Pending, failing, cancelled, and an empty check rollup are not a pass.
- The pull request state is `MERGED` into `<production>`.

Report the branch name, pull request number and URL, base branch, check names and conclusions, and the merge commit.

## Step 1: Name the production branch

Fetch first. The production branch is the remote default, not a guess between `main` and `master`.

```bash
git fetch origin
git symbolic-ref --short refs/remotes/origin/HEAD
```

Use the name after `origin/`. If `origin/HEAD` is missing, read the default from `git ls-remote --symref origin HEAD`. If that is also missing, stop and say so. Do not invent `main` when the remote default is `master`, or the reverse.

Call that branch `<production>` for the rest of this skill.

## Step 2: Keep a dirty tree intact

Record the work before any checkout or update:

```bash
git status --short --branch
git diff --stat
git diff --cached --stat
```

Uncommitted edits and untracked files that belong to this work must end on the new branch. Do not discard them with `reset --hard`, `checkout --`, or `clean`.

- A dirty tree can move with `git checkout -b` when the files do not conflict.
- If updating `<production>` would overwrite local edits, stash including untracked work files, update, create the branch, then restore the stash. If the stash conflicts, stop and resolve it. Do not drop the stash.
- Leave secrets unstaged (`.env`, credentials, tokens, keys). Say which paths you left out.
- Leave unrelated local-only scratch unstaged (editor backups, local tool output). Say which paths you left out.

## Step 3: Sync local production with the remote

Compare `HEAD` of local `<production>` with `origin/<production>` after the fetch.

- **Same commit:** in sync.
- **Behind:** update local `<production>` to `origin/<production>` before cutting the work branch. Use the stash rule in Step 2 if the tree is dirty.
- **Ahead:** those commits are local work. They go on the work branch in Step 4. After they have moved, local `<production>` must match `origin/<production>` again.
- **Diverged:** stop. Do not reset or rebase the production branch. Report both commits.

Do not start the pull request from a stale production commit.

## Step 4: Put the local changes on a separate branch

If the work is already on a non-production branch, stay on it. Update it with `origin/<production>` by merge when it is behind, so the pull request contains the current production history. Do not rebase unless the founder asked.

Otherwise create a new local branch from the synced `<production>` tip and put the local changes there.

Commit on that branch. The message says why. Do not amend unless the founder asked and the amend rules allow it. Do not commit on `<production>`.

## Step 5: Push the work branch

Push only the work branch, and set it to track the remote branch of the same name.

```bash
git push -u origin HEAD
```

Do not push `<production>`. Do not force-push. If the remote branch already exists and the push is rejected, fetch and merge the remote work branch, then push again. Do not overwrite it.

## Step 6: Open or reuse the pull request

Use `gh`. Target `<production>`.

- If no pull request exists for this branch, open one. The body says what changed and how to test it.
- If an open pull request already exists from this branch into `<production>`, use that pull request. Push further commits to the same branch. Do not open a second one.
- If the open pull request targets a different base, stop and report the base. Do not retarget or merge it until the founder confirms `<production>`.
- If the only pull request for this branch is merged or closed, do not revive it. Cut a new branch from the freshly synced `<production>` and open a new pull request.

Return the pull request number and URL.

## Step 7: Wait until every check passes

Watch the pull request checks until each one has finished.

- **All passed:** go to Step 8.
- **Any failed, cancelled, or skipped required check:** fix the cause on this same branch, commit, push, and wait again. Do not merge. Do not skip the check. Do not open a replacement pull request for the same work.
- **Pending or queued:** keep waiting. Pending is not a pass.
- **No checks reported yet:** wait and look again. An empty rollup is not a pass. If none appear after the wait, stop and say that there is no green check to merge on.

Repeat until the success criteria for checks are met.

## Step 8: Merge

Merge on GitHub only when Step 7 is green and the pull request is mergeable.

```bash
gh pr merge <number> --merge
```

Do not merge locally. Do not force-push. If branch protection or a review blocks the merge, stop and report the block.

Confirm `state` is `MERGED`, the base is `<production>`, and record the merge commit. Then fetch and fast-forward local `<production>` to `origin/<production>` only if the work tree is clean.

## When not to use

- The founder asked not to push or not to merge.
- Any check is still running, failing, or absent.
- Local `<production>` was never compared with `origin/<production>`.
- The pull request targets a base other than the remote default and the founder has not confirmed it.
---
