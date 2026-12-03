# Grain plugin

Install: `/plugin install grain-tools --marketplace pattrnlabs/grain`. From a terminal, `claude plugin marketplace add pattrnlabs/grain` then `claude plugin install grain-tools@grain`, or `codex plugin marketplace add pattrnlabs/grain` then `codex plugin add grain-tools@grain`.

Antigravity: `agy plugin install https://github.com/pattrnlabs/grain/tree/main/plugins/grain`. Antigravity needs Grain installed and Node.js, because its server is started by a small Node script.

Gives Claude Code, Codex, Cursor and Antigravity the Grain MCP server and a skill that teaches the agent to use it.

The MCP server connects to the Grain installation managed by the Grain installer. It does not bundle or install a second copy of Grain, and it does not download anything. Claude Code, Codex and Cursor do not require Node.js; Antigravity does. The plugin checks `GRAIN_BIN`, then the installer home (`GRAIN_HOME`, defaulting to `~/.grain`), then a `grain` command on `PATH`. A candidate must identify itself with the Grain CLI's `Usage: grain` help output before the plugin starts it. Install Grain from https://grain.tools. If Grain is installed outside the default location, set `GRAIN_HOME` to its home directory or `GRAIN_BIN` to its CLI path.

## Privacy Policy

Grain runs on your machine. Queries, results and credentials stay on your machine and are not sent to Pattrnlabs. Grain sends anonymous usage telemetry, which you can turn off. Full policy: https://grain.tools/docs/privacy. Contact: hi@pattrnlabs.com.

## License

The files in this plugin folder are MIT licensed. See the LICENSE file in this folder. The Grain program the plugin starts is proprietary software and is not covered by that license.
