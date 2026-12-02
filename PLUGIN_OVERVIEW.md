See where each thread runs, and when it last did something, without opening it.

## What you get

A second line under every thread title in bb's sidebar:

- the thread's **project** (left out for your personal project),
- its **environment**: the worktree's branch when it has one, otherwise the
  environment's name or provider,
- the **machine** its work runs on,
- how long ago it **last ran**: when the thread last started, finished or
  failed. Opening, renaming or pinning a thread does not reset it.

Long names truncate; hover a segment for the full text.

## Setup

Turn on Organize → Rows → Metadata in the thread list, or run
`bb thread-list prefs set showRowMetadata true`. The line shows next to other
plugins' row metadata, such as a pull request badge.

## How it works

The line is drawn from what the sidebar already knows about each thread. The
plugin stores nothing, adds no requests per row, and calls no external
service. Requires bb 0.51 or later.
