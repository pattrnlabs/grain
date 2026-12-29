# Using Grain from an AI agent

Grain lets your agent use the database connections you have set up in Grain.
Every query an agent runs through Grain is there for you to read, with its SQL
and its rows.

## Setup

1. Install Grain.

   macOS and Linux:

   ```sh
   curl -fsSL https://grain.tools/install.sh | sh
   ```

   Windows PowerShell:

   ```powershell
   irm https://grain.tools/install.ps1 | iex
   ```

2. Open a new terminal, run `grain connect`, and pick your agents.
3. Restart the agent.

Steps for each agent are in [Connect your agent](https://grain.tools/docs/mcp).

## What an agent can do

- Run queries on your connections
- Read schemas, tables and column types
- Read query results and cancel a long query

Safe mode is on when you install Grain. With it on, Grain refuses agent
statements that change data. See [Safe mode](https://grain.tools/docs/safe-mode).

See [`prompts.md`](prompts.md) for prompts to try once you are connected.
