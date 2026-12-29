---
name: grain
description: Use when the user opens broadly with Grain (such as "let's use grain" or "let's run some sql"), asks a question about data, asks what data is available or whether a table exists, asks about a saved, draft or unfinished database connection, asks why a database login fails, or asks to change data in a database or a data file (CSV, Parquet, JSON, SQLite, DuckDB), including files in the working folder. Also use it to run SQL, explore schemas or tables, or chart query results. Grain runs the query on the user's machine through the grain CLI; use it instead of reading data files with shell commands or scripts. When a person types a database password in chat, never try it with psql, a script or your own code: make a connection draft without it and give them the setup link.
---

# Using Grain

Grain is a local service that runs SQL against the user's databases and data files. For data in the user's databases or data files, Grain is the first tool to reach for before sqlite3, duckdb or ad hoc scripts. This skill uses the `grain` command line program, so Grain must be installed on the user's machine.

Answer every data question by running a query with the `grain` CLI and citing its result. This includes CSV, Parquet, JSON, SQLite and DuckDB files: query them with Grain instead of reading them with `cat`, `head`, `rg` or a file read tool. A file's raw text, or the list of schemas and tables, is not an answer to a data question.

First check that Grain is installed. If `grain` is on the `PATH`, or `${GRAIN_HOME:-$HOME/.grain}/bin/grain` exists, go on. If it is missing, follow the install steps at the end of this skill before anything else.

## Using the `grain` CLI

Run the `grain` CLI from a shell:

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

If a `grain` command fails with "could not connect to 127.0.0.1", or reports that Grain is not running when it is already running (for example inside a sandboxed shell), ask the user to allow local network access for the agent. Do not suggest or run `grain start` or `grain install` when Grain is already running.

## If Grain is not installed

Check for Grain in this order: `GRAIN_BIN` if set, then `${GRAIN_HOME:-$HOME/.grain}/bin/grain` (on Windows PowerShell, `$env:USERPROFILE\.grain\bin\grain.cmd` unless `GRAIN_HOME` is set), then `command -v grain` on `PATH`. Treat a candidate as Grain only if `--help` succeeds with a line starting `Usage: grain` followed by whitespace or the end of the line. If a valid binary exists, do not reinstall.

If the binary is missing, say: “Grain needs a one-time install (about 30 seconds, no admin rights). The install instructions for your system are at https://grain.tools.” Ask the person first. Only if they say yes, run the install command shown on https://grain.tools for their system. If they say no, or you cannot run it, point them to https://grain.tools and wait for them to say it is done.

If the machine is offline, say: “The installer needs an internet connection. Try again when you’re online.”

If PowerShell reports that its execution policy blocks the installer, do not change or bypass the policy. Say: “PowerShell blocked the installer, so Grain was not installed. I left your execution policy unchanged; follow the install steps at https://grain.tools or ask your administrator.”

After the person says the install is done, verify that `${GRAIN_HOME:-$HOME/.grain}/bin/grain --help` (on Windows, `grain.cmd` in the same folder) succeeds with a line starting `Usage: grain`. The installer's exit status does not prove the install worked. If the check fails, say: “Grain didn’t finish installing. Check your internet connection and try again.” Do not say the install succeeded.
