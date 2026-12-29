# Changelog

## [Unreleased]

## [1.0.1] - 2026-12-29

### Changed

- The extension page explains how to connect your agent and try the demo, and the list of changes in each version is now included with Grain.

## [1.0.0] - 2026-12-29

### Changed

- Grain is 1.0.0. The browser workspace is no longer a Beta. Charts and the Agent view are marked Experimental, which means they work but may change between releases.
- The side rail and the About page link to the docs and to Grain on GitHub, the Settings icon is drawn correctly, and a connection's Authentication choices are all visible instead of in a menu.

### Fixed

- The BigQuery logo is complete, the pages Grain shows when something is missing or turned off have its look, and the page after Google sign-in has Grain's look and says when the sign-in did not finish.

## [0.10.71] - 2026-12-29

### Added

- You can now discard unsaved queries one at a time or all at once, in the browser workspace and in VS Code.
- You can connect to BigQuery by signing in with your Google account, without a key file or gcloud.
- A query with no connection in VS Code now offers Add a connection, and runs on the new connection once you save it.

### Changed

- Run no longer writes your saved .sql file. Only Save does.
- Clicking a table in Schema now only shows its columns. Use Preview to see its rows.
- The connection, query, history and agent pages in the browser workspace now use the same buttons, loading and empty states, and plain wording.
- Results, charts and the result card in agent apps now use the same buttons, switches and words, and show loading, empty, failed and cancelled results the same way everywhere.
- The connections page, the add connection form and the menus in VS Code now look and read like the ones in the browser.

### Fixed

- The command npx -y grain-tools --stdio works again on a computer without Grain: your agent gets a temporary Grain that runs queries and gives you a link when it needs a folder.
- A temporary Grain now says it keeps your password in memory until it stops, instead of saying it is stored on your computer.
- A connection's page now lists queries that ran on it from the run list, not only from open tabs.
- A failed run keeps its error on screen instead of sometimes showing the rows of the run before it.
- A saved query file whose text differs from disk now stays marked as unsaved with Save enabled, including after a failed run or when closed and reopened after a reload.
- Edits you discard no longer come back, edits to a closed file are always kept, and Save works again after a lost connection.
- Clicking a run in Runs now switches to that run's result even when the query has newer results.
- A run opens from Runs even just after you close its result.
- Reloading the browser workspace after more than ten runs in one query no longer turns dropped results into extra query tabs or Unsaved entries.
- Save on an unsaved query now asks for a name, writes a .sql file in the queries folder (also after Run), removes the unsaved entry, and uses a save icon in Unsaved.
- Previewing a table now works on SQL Server and StarRocks.
- Fixed schema search, the schema list after a connection change, deleted connection names, file paths with ~ or quotes, Max rows checks, the Theme setting, the unused server address, the update switch and the delete connection box.
- Results in Grain are clearer: export says when rows are missing, a write says what it changed, the question before a write names the connection, dark charts are readable, and a stopped Grain is explained in plain words.
- Clicking a query reference in the Agent view no longer pushes the top bar off the screen.
- In VS Code you can open a connection with the keyboard, and screen readers name the password and filter search fields.
- Clicking an item no longer leaves a border around it. The outline shows only when you move around with the keyboard, and it now goes around the whole item.
- BigQuery dates, times and locations show as plain text instead of an object.
- A saved query open in two browser windows keeps its newest text after Grain restarts.

### Security

- Allowing an agent to read a folder now shares exactly the folder the question showed, and refusals for protected folders no longer name them.

## Earlier versions

Versions before 0.10.71 were previews of Grain. Their changes are not listed here.
