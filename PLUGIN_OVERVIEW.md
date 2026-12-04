Tell your threads apart in the sidebar at a glance. A second line under each
thread title shows where the thread runs and how long ago it last did
something, so you know which thread is which, and which ones went stale,
without opening them.

## What you get

- The thread's project, left out for your personal project.
- Its environment: the worktree's branch when it has one, otherwise the
  environment's name or provider.
- The machine its work runs on.
- How long ago it last ran: when the thread last started, finished or failed.
  Opening, renaming or pinning a thread does not reset it.
- Long names truncate; hover a segment for its full text, or the time for
  the exact date.

## How it works

The line is drawn from what the sidebar already knows about each thread. The
plugin stores nothing, adds no requests per row and calls no external
service. It sits next to other plugins' row metadata, such as a pull request
badge.

## Requirements

- bb 0.51 or later, using bb's built-in sidebar thread list.
- Row metadata turned on: Threads actions → Organize → Rows → Metadata, or
  `bb thread-list prefs set showRowMetadata true`.
