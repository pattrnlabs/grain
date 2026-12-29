# Grain SQL

**Let your agent query your database. See exactly what it ran.**

Grain connects AI agents to your databases from your own computer. You can read the SQL and the rows behind every query an agent runs through Grain. You can also run your own `.sql` files in the same panel.

![The Grain panel in VS Code showing the SQL of a query an agent ran](https://grain.tools/screenshots/vscode-agent-sql.png)

- **Check the query, not just the answer.** Agent queries appear in their own tab in the Grain panel, with the SQL and the rows.
- **Agent writes are refused by default.** Safe mode is on when you install Grain. You decide if you want to turn it off.
- **Passwords stay out of the chat.** Your agent fills in the connection details. You type the password on a page on your own computer.
- **Free, with no account.** Grain has no hosted service and no AI model of its own. You bring your own agent.

## Try it without a database

1. Install Grain SQL and open any folder.
2. Open the **Grain** panel and choose **Try the demo**. Grain adds a small bookstore example to your folder.
3. Put your cursor in a query and press `Cmd+Enter` on macOS, or `Ctrl+Enter` on Windows and Linux.

The demo reads local CSV files.

## Connect your agent

1. Choose **Set up Grain** in the Grain panel. You can also install Grain from a terminal.

   macOS and Linux:

   ```sh
   curl -fsSL https://grain.tools/install.sh | sh
   ```

   Windows PowerShell:

   ```powershell
   irm https://grain.tools/install.ps1 | iex
   ```

2. Open a new terminal, run `grain connect`, and pick your agents.
3. Restart the agent and ask it: "Show me the Grain demo data."

`grain connect` can set up Claude Desktop, Claude Code, VS Code, Cursor, Windsurf and Codex. We test Claude Desktop and VS Code. Steps for each agent are in [Connect your agent](https://grain.tools/docs/mcp).

Each query your agent runs then shows up in the Grain panel, with its rows:

![The Grain panel in VS Code showing the rows of the same query](https://grain.tools/screenshots/vscode-agent-rows.png)

## Connect your database

Run **Grain: Manage connections** from the Command Palette and add a connection. Grain supports ten databases:

PostgreSQL, MySQL (and MariaDB), StarRocks, SQL Server, SQLite, DuckDB, Trino, Snowflake, BigQuery and Elasticsearch.

Grain can also query CSV, Parquet and JSON files without a connection. Some databases need a driver, and Grain offers to download it the first time. See [Connectors](https://grain.tools/docs/connectors).

## What safe mode does

With safe mode on, Grain refuses agent statements that change data. On PostgreSQL, SQLite and DuckDB there is a second barrier in the database engine. On the other seven, Grain's own check of the SQL is the only barrier, so use a database login that can only read if the data matters. See [Safe mode](https://grain.tools/docs/safe-mode).

When you run a statement that changes data yourself, Grain asks you to confirm it first.

## Privacy

Your queries go from your computer to your database. They do not pass through a server we run. If you connect an agent, the agent receives the schemas and rows it asks for, and its provider's privacy policy applies to them.

Grain sends anonymous usage data and crash reports. Crash reports hold redacted stack traces. Neither ever includes SQL text, results, credentials, host names, or table and column names. You can turn this off in Grain settings under **General**, and Grain also follows the VS Code telemetry setting. See the [privacy policy](https://grain.tools/docs/privacy).

## Help

- [Documentation](https://grain.tools/docs)
- [What changed in each version](https://github.com/pattrnlabs/grain/blob/main/CHANGELOG.md)
- [Report a bug or ask a question](https://github.com/pattrnlabs/grain/issues)
- Email: support@pattrnlabs.com

Grain is free to use for personal and business work. It is not open source. See the [terms of use](https://grain.tools/docs/terms).
