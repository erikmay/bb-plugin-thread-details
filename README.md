# Thread Details for bb

A [bb](https://github.com/get-bb/bb) plugin that adds a metadata line under
each thread title in the sidebar: the thread's project, its environment (the
branch when it has one), the machine it runs on, and how long ago it last ran.

- **Project** for threads outside your personal project.
- **Environment or branch**: the worktree's branch, else the environment's
  name or provider.
- **Machine**: where the thread's work runs.
- **Last run**: time since the thread last started, finished or failed.
  Opening, renaming or pinning a thread does not reset it.

Hover a segment for its full text. The plugin stores nothing and calls no
external service.

## Install

```sh
bb plugin install git:https://github.com/erikmay/bb-plugin-thread-details.git@v0.2.0
bb thread-list prefs set showRowMetadata true
```

The second command turns on the metadata line (Organize → Rows → Metadata in
the thread list). Requires bb 0.51 or later.

## Development

```sh
npm install
npm run typecheck
bb plugin install .          # from this checkout
bb plugin build . && bb plugin reload thread-details
```

`PLUGIN_OVERVIEW.md` is the long-form description shown on the bb
marketplace page.

## License

[MIT](LICENSE)
