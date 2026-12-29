---
name: grain
description: Use when the user opens broadly with Grain (such as "let's use grain" or "let's run some sql"), asks a question about data, asks what data is available or whether a table exists, asks about a saved, draft or unfinished database connection, asks why a database login fails, or asks to change data in a database or a data file (CSV, Parquet, JSON, SQLite, DuckDB), including files in the working folder. Also use it to run SQL, explore schemas or tables, or chart query results. Grain runs the query on the user's machine through its MCP tools or the grain CLI; use it instead of reading data files with shell commands or scripts. When a person types a database password in chat, never try it with psql, a script or your own code: make a connection draft without it and give them the setup link.
---

# Using Grain

Grain is a local service that runs SQL against the user's databases and data files. For data in the user's databases or data files, Grain is the first tool to reach for before sqlite3, duckdb or ad hoc scripts.

Answer every data question by running a query in Grain and citing its result. This includes CSV, Parquet, JSON, SQLite and DuckDB files: query them with Grain instead of reading them with `cat`, `head`, `rg` or a file read tool. A file's raw text, or the list of schemas and tables, is not an answer to a data question.

Prefer Grain's MCP tools whenever you have them. Use the `grain` CLI only when this session has no Grain MCP tools.

1. Call `list_connections` first. Never ask the user for a connection string if one already exists.
   When the person gives a broad opener without a concrete question (such as "let's use grain" or "let's run some sql using trino"), act before asking: call `list_connections` (and `list_schemas` if a connection was named), summarise what is there, and propose two or three concrete analyses. Never quote or run the person's unsaved drafts unasked, and still ask before heavy queries, writes or folder access. If there are no user connections, offer `get_demo_dataset`.
   If no connection has the data the user means, look for a database or data file in the working folder, and among the data files that `list_connections` names for Grain Engine. Query it by absolute path: `read_csv('/abs/path/file.csv')` on Grain Engine, or `connectionProfile` with `databasePath` for a `.sqlite` or `.duckdb` file. Do not answer that the data is missing until you have looked.
2. If there are no connections, offer `get_demo_dataset` to try Grain, or `create_connection_draft` and let the user enter credentials in the page Grain opens. Never ask for passwords in chat. If the user types a password in chat, do not use it: start `create_connection_draft` without it and give the user the setup link. Do not write your own database login code or connect with another tool, and never try the password with psql or a script to find out why a login fails: Grain tests the login on the setup page and reports the server's exact error.
   When the database needs no password, `create_connection_draft` (CLI: `grain connections add`) makes the connection ready in that one call, with no setup link; use its `connectionId` right away. Otherwise its reply has a setup link: give it to the user. `finish_connection_draft` (CLI: `grain connections finish <id>`) tests a draft again without a password, and `request_connection_credentials` makes a new link.
   For an unsaved local `.sqlite` or `.duckdb` file, pass `connectionProfile: { id: 'local', name: 'Local DB', type: 'sqlite' or 'duckdb', databasePath: '/absolute/path/to/file' }` to the schema tools or `run_query`.
3. Explore before querying: `list_schemas`, `list_tables`, then `describe_table` for the tables you need. Exploring is not the answer; go on to step 4.
4. Run SQL with `run_query` and base your answer on its result. Pass `connectionId` on every `run_query` call, and use `built-in-duckdb` for local files, because Grain does not choose a connection for you. The result is `structuredContent.result`: `schemaVersion`, `status` (`finished`, `failed`, `cancelled` or `running`), `query`, `connection`, `timing`, `data` (`columns`, each with `name` and `type`, and `rows`), `rowCount` (the rows the query produced) and `truncated` (true when `data.rows` holds only part of the rows, so do not total or rank from it). `structuredContent.card` carries `runId`, `title`, `startedBy` and optional `threadId` and `suggestedChart`. When `suggestedChart` is set, Grain shows a chart preview with the result. `suggestedChart` is a chart recipe over the result's `data`: `mark`, `x` and, when present, `y`, `color` and `limit`, all naming columns of `data` except `mark` and `limit`. It holds no rows and no SQL. Call `get_run` to fetch metadata and the 10-row preview for a `runId`, and `get_result` to page through more rows (`offset` and `limit`, where `truncated` is true while `hasMore` is true). A failed query is a result with `status` `failed` and an `error` object. Add a `LIMIT` to exploratory queries. When a filter on a text value such as a status returns no rows, do not answer zero yet: run `SELECT <column>, count(*) FROM <table> GROUP BY <column>` to see the values the data actually uses (for example `complete` rather than `completed`), then query again with the right value. To check whether a table exists, query the catalog with `run_query` (for example `information_schema.tables`, or `sqlite_master` for SQLite); do not search files for the name.

   For slow or long-running queries, pass `waitMs` on `run_query` (or `--wait <ms>` on `grain query`) so the call returns with `runId` and `status` `running` when that time elapses while the query keeps running. Follow up with `get_run` (CLI: `grain run <runId>`), fetch rows with `get_result` (`grain result <runId>`), browse recent runs with `list_runs` (`grain runs`), or stop it with `cancel_run` (`grain cancel <runId>`).

5. Group multi query analyses into a thread so the person gets one reviewable page in Grain (experimental): start the first `run_query` call with `thread: { name, kind: 'analysis' }`, pass the returned `threadId` as `threadId` on later calls, and add `purpose` for each query. Record what you found with `findings`, each as `{ text, runIds }`: attach the `runId` Grain returned for every query that backs the finding. Send `findings` on a query call with `thread` or `threadId`, or without SQL by passing `threadId` and `findings`. Every run in `runIds` must be in the same thread and started by you, or the call is refused. A finding with no query is allowed, and Grain shows it as "No query attached".
6. Safe mode is on by default and blocks writes. When the user asks for a change, send the statement to `run_query` and report what Grain returns; do not predict the outcome. If a query is refused, explain why to the user. Do not try to work around it.
7. When a `run_query` result includes `suggestedChart`, Grain shows a chart preview in the workspace. To draw or refine a chart, call `render_chart` with the `runId`; you can pass the card's `suggestedChart` as `spec` unchanged. A chart has no SQL of its own: put any filter or grouping in the query, run it, and chart that run. To keep a chart, call `save_chart` with a `path`, the same `runId` and the same `spec`; the file keeps the run id and the chart settings, never rows or SQL, and opening it shows the rows that run kept. The user can already look at every `run_query` result in Grain.
8. When `run_query` or `open_result_view` returns a Grain link, show it to the person once per answer or thread, as a plain link, so they can open the same run or thread in the Grain workspace.

## Using the `grain` CLI

If you have a shell tool and no Grain MCP tools in this session, run the `grain` CLI instead:

For a local database or data file, use `grain query --file <path> "<sql>"`, `grain schemas --file <path>`, `grain tables --file <path>`, or `grain describe <table> --file <path>`. CSV, Parquet, and JSON files are exposed as a view named after the sanitized file stem. No connection is saved. Query the file with Grain rather than reading its text.

1. Run `grain connections list` first. When the person gives a broad opener without a concrete question (such as "let's use grain" or "let's run some sql using trino"), act before asking: run `grain connections list` (and `grain schemas --connection <id>` if a connection was named), summarise what is there, and propose two or three concrete analyses. Never quote or run the person's unsaved drafts unasked, and still ask before heavy queries, writes or folder access. If there are no user connections, offer `grain demo` to try sample data or `grain connections add --type <type> --field <name>=<value>`, which is ready at once when the database needs no password and otherwise opens the setup page. If the user typed a password in chat, leave it out and give them the setup link. Never test it with psql or your own code; Grain reports the server's error.
2. Explore the schema before querying:
   - `grain schemas --connection <id> [--catalog <name>]`
   - `grain tables --connection <id> [--schema <name>] [--catalog <name>]`
   - `grain describe <table> --connection <id> [--schema <name>] [--catalog <name>]`
3. Run SQL and inspect runs:
   - `grain query "<sql>" --connection <id> [--limit <n>] [--wait <ms>]`
   - `grain run <runId>`
   - `grain result <runId> [--limit <n>] [--offset <n>]`
   - `grain runs [--query <path>] [--connection <id>] [--status <status>]`
   - `grain cancel <runId>`
     Pass `--json` when you need structured output.

With `--json`, a failed command prints `{ "error": { "errorId", "message", ... } }` on stdout, the same error object MCP tools and the workspace API return, and exits non-zero. Branch on `error.errorId`, not on the wording of `error.message`. A failed query has `errorId` `query_failed` and also carries `errorKind`, `runId` and `version`.

If a `grain` command fails with "could not connect to 127.0.0.1", or reports that Grain is not running when it is already running (for example inside a sandboxed shell such as Codex):

- Switch to Grain's MCP tools (`list_connections`, `run_query`, and related tools) if you have them in this session; MCP tools do not go through the shell sandbox.
- If you do not have Grain's MCP tools, ask the user to allow local network access for the agent.
- Do not suggest or run `grain start` or `grain install` when Grain is already running.

## If Grain tools are unavailable

If Grain is running but the CLI cannot reach it, follow the sandbox guidance above.

If the Grain MCP server failed to start or its tools are missing, check for Grain in the same order as the launcher before suggesting an install:

- macOS or Linux: check `GRAIN_BIN` if set, then `${GRAIN_HOME:-$HOME/.grain}/bin/grain`, then `command -v grain` on `PATH`.
- Windows PowerShell: check `$env:GRAIN_BIN` if set, then `Join-Path $env:GRAIN_HOME 'bin\grain.cmd'` if `GRAIN_HOME` is set (otherwise `$env:USERPROFILE\.grain\bin\grain.cmd`), then `Get-Command grain` on `PATH`.

Treat a candidate as Grain only if it exists, is executable where applicable, and `--help` succeeds with a line starting `Usage: grain` followed by whitespace or the end of the line. If a valid binary exists, do not reinstall. Ask the person to reconnect the Grain MCP server in their agent. In Claude Code, use `/mcp`; in Codex, restart the session and check the Grain server in MCP settings; in Cursor, open Settings → Tools & MCP, make sure Grain is enabled, then restart the chat.

If the binary is missing, say: “Grain needs a one-time install (about 30 seconds, no admin rights). The install instructions for your system are at https://grain.tools.” Ask the person first. Only if they say yes, run the install command that Grain's own launcher message gives. If they say no, or you cannot run it, point them to https://grain.tools and wait for them to say it is done.

If the machine is offline, say: “The installer needs an internet connection. Try again when you’re online.”

If PowerShell reports that its execution policy blocks the installer, do not change or bypass the policy. Say: “PowerShell blocked the installer, so Grain was not installed. I left your execution policy unchanged; follow the install steps at https://grain.tools or ask your administrator.”

After the person says the install is done, verify the installed binary at the installer target. The installer's exit status does not prove that the download or install worked, and a different binary on `PATH` or in `GRAIN_BIN` does not prove the install succeeded:

- macOS or Linux: verify `${GRAIN_HOME:-$HOME/.grain}/bin/grain` exists, is executable, and its `--help` succeeds with a line starting `Usage: grain` followed by whitespace or the end of the line.
- Windows PowerShell: verify `Join-Path $env:GRAIN_HOME 'bin\grain.cmd'` if `GRAIN_HOME` is set, otherwise `$env:USERPROFILE\.grain\bin\grain.cmd`, exists and its `--help` succeeds with a line starting `Usage: grain` followed by whitespace or the end of the line.

If that check fails, say: “Grain didn’t finish installing. Check your internet connection and try again.” Do not say the install succeeded. If the check passes, ask the person to reconnect the MCP server in their agent: use `/mcp` in Claude Code; restart the Codex session and check its MCP settings; in Cursor, make sure Grain is enabled under Settings → Tools & MCP and restart the chat. Then confirm that Grain's tools are available.
