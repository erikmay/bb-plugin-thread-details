# Thread Details

See each thread's project, environment, machine and last run under its title in the sidebar, without opening it.

![Sidebar thread rows, each with a second line for environment, machine and time since the last run](screenshots/sidebar.png)

Every thread row in bb's sidebar gets a second line: the project, the
environment or branch, the machine the thread runs on, and how long ago it
last ran. You can tell threads apart and spot stale ones without opening them.

## What you get

- **Project:** shown for threads outside your personal project.
- **Environment or branch:** the worktree's branch when it has one, otherwise
  the environment's name or provider.
- **Machine:** where the thread's work runs.
- **Last run:** time since the thread last started, finished or failed
  (`now`, `5m`, `3h`, `2d`, `4mo`, `1y`). Opening, renaming or pinning a
  thread does not reset it.
- **Full text on hover:** long names truncate; hover a segment for its full
  text, or the time for the exact date.

## Requirements

- bb ≥ 0.51.
- bb's built-in sidebar thread list, with row metadata turned on (see
  Install). A plugin that replaces the thread list only shows the line if it
  renders row metadata.

## Install

From the bb marketplace (bb-community):

    bb plugin install thread-details

Or straight from GitHub:

    bb plugin install git:https://github.com/erikmay/bb-plugin-thread-details.git

Then turn on the metadata line, in the thread list under Threads actions (…)
→ Organize → Rows → Metadata, or from the CLI:

    bb thread-list prefs set showRowMetadata true

## How it works

The plugin adds a row metadata component to the sidebar thread list. It draws
the line from what the sidebar already knows about each thread: its project,
environment, machine and status times, plus the names of your projects and
environment providers. It adds no requests per row, stores nothing and calls
no external service.

The last-run time uses the moment the thread's status last changed. A thread's
general "updated" time also moves when you open, rename, pin or file it, so it
would read "now" for any thread you just looked at. Older rows without a
status time fall back to it. The times refresh once a minute.

The line sits next to other plugins' row metadata, such as a pull request
badge.

## Notes

- Built on bb's experimental thread row metadata and sidebar thread APIs,
  which may change.

## Development

    npm install
    npm run typecheck
    bb plugin build
    bb plugin install . --yes

## License

MIT © Erik May
