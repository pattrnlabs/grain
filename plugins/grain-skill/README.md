# Grain SQL

**Let your agent query your database and see exactly what it ran.**

Grain lets Claude query your databases and data files from your own computer. You can see the SQL and the rows behind every query it runs through Grain.

- **Agent writes are refused by default.** Safe mode is on when you install Grain. You decide if you want to turn it off.
- **Passwords stay out of the chat.** You type a database password on a page on your own computer.
- **Files work too.** Ask about a CSV, Parquet, JSON, SQLite or DuckDB file without setting anything up.
- **Free, with no account.** Grain has no hosted service and no AI model of its own.

## What you need

This plugin contains only the skill that teaches Claude to use Grain. Grain itself is a separate program. Install it on your computer first by following the [install guide](https://grain.tools/docs/install). The plugin does not download or install it. If Grain is missing, Claude gives you that link.

## Try it

- Use Grain to list my database connections
- Use Grain to show the tables in my warehouse and describe the largest one
- Use Grain to show the ten newest rows in orders.csv

## Privacy Policy

Grain runs on your computer. Pattrnlabs never receives your queries, results or passwords. Your agent receives the results of the queries it runs. Grain sends anonymous usage events and crash reports to PostHog, never your SQL, results or passwords, and you can turn this off. When you use BigQuery or another hosted database, your queries go from your computer straight to that database. Read the [full privacy policy](https://grain.tools/docs/privacy).

## Help and license

Read the [guides](https://grain.tools/docs), [report a problem](https://github.com/pattrnlabs/grain/issues) or write to support@pattrnlabs.com.

This plugin is MIT licensed. The Grain program is free to use and is not open source.
