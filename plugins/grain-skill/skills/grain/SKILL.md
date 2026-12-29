---
name: grain
description: Use when the user opens broadly with Grain (such as "let's use grain" or "let's run some sql"), asks a question about data, asks what data is available or whether a table exists, asks about a saved, draft or unfinished database connection, asks why a database login fails, or asks to change data in a database or a data file (CSV, Parquet, JSON, SQLite, DuckDB), including files in the working folder. Also use it to run SQL, explore schemas or tables, or chart query results. Grain runs the query on the user's machine through the grain CLI, so the user can see the SQL and the rows behind each answer. When a person types a database password in chat, leave it out and give them the setup link, so the password stays out of commands and logs.
---

# Using Grain

Grain is a local service that runs SQL against the user's databases and data files. For data in the user's databases or data files, Grain is a good first choice, because the user can see the SQL and the rows behind every answer. This skill uses the `grain` command line program, so Grain must be installed on the user's machine.

When a question is about data in the user's databases or data files, run a query with the `grain` CLI and cite its result, so the user can check the answer. This includes CSV, Parquet, JSON, SQLite and DuckDB files. A list of schemas and tables does not answer a question about the data in them.

First check that Grain is installed. If `grain` is on the `PATH`, or `${GRAIN_HOME:-$HOME/.grain}/bin/grain` exists, go on. If it is missing, follow the last section of this skill.

## Using the `grain` CLI

Run the `grain` CLI from a shell:

For a local database or data file, use `grain query --file <path> "<sql>"`, `grain schemas --file <path>`, `grain tables --file <path>`, or `grain describe <table> --file <path>`. CSV, Parquet, and JSON files are exposed as a view named after the sanitized file stem. No connection is saved.

1. Run `grain connections list` first. When the person gives a broad opener without a concrete question (such as "let's use grain" or "let's run some sql using trino"), act before asking: run `grain connections list` (and `grain schemas --connection <id>` if a connection was named), summarise what is there, and propose two or three concrete analyses. Never quote or run the person's unsaved drafts unasked, and still ask before heavy queries, writes or folder access. If there are no user connections, offer `grain demo` to try sample data or `grain connections add --type <type> --field <name>=<value>`, which is ready at once when the database needs no password and otherwise opens the setup page. If the user typed a password in chat, leave it out and give them the setup link. Grain tests the login on the setup page and reports the server's error.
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

If a `grain` command fails with "could not connect to 127.0.0.1", or reports that Grain is not running when it is already running (for example inside a sandboxed shell), ask the user to allow local network access for the agent. Grain does not need to be started again in that case.

## If Grain is not installed

Check for Grain in this order: `GRAIN_BIN` if set, then `${GRAIN_HOME:-$HOME/.grain}/bin/grain` (on Windows PowerShell, `$env:USERPROFILE\.grain\bin\grain.cmd` unless `GRAIN_HOME` is set), then `command -v grain` on `PATH`. Treat a candidate as Grain only if `--help` succeeds with a line starting `Usage: grain` followed by whitespace or the end of the line.

If the binary is missing, say: “Grain is not installed on this computer. You can install it from https://grain.tools/docs/install. Tell me when it is done.” Then wait. The person installs Grain themselves. This plugin does not download or install it.

After the person says the install is done, check that `${GRAIN_HOME:-$HOME/.grain}/bin/grain --help` (on Windows, `grain.cmd` in the same folder) succeeds with a line starting `Usage: grain`. If the check fails, say that Grain did not finish installing and point them to https://grain.tools/docs/install again.
