See where each thread runs without opening it.

## What you get

A second line under every thread title in the sidebar with the thread's
project, its environment (the branch when it has one), the machine it runs
on, and how long ago it was last active.

## Setup

Turn on Organize → Rows → Metadata in the thread list, or run
`bb thread-list prefs set showRowMetadata true`.

## How it works

The line is drawn from what the sidebar already knows about each thread.
The plugin stores nothing and calls no external service.
