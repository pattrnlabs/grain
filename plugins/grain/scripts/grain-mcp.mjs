import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const windows = process.platform === 'win32';
const names = windows ? ['grain.cmd', 'grain.exe'] : ['grain'];

function run(candidate, args, options) {
  const useShell = windows && /\.(cmd|bat)$/i.test(candidate);
  return [useShell ? `"${candidate}"` : candidate, args, { ...options, shell: useShell }];
}

function isGrain(candidate) {
  try {
    if (!fs.statSync(candidate).isFile()) return false;
    if (!windows) fs.accessSync(candidate, fs.constants.X_OK);
    const [command, args, options] = run(candidate, ['--help'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 30000,
    });
    const result = spawnSync(command, args, options);
    return result.status === 0 && /^Usage: grain(\s|$)/m.test(result.stdout || '');
  } catch {
    return false;
  }
}

function findGrain() {
  const candidates = [];
  if (process.env.GRAIN_BIN) candidates.push(process.env.GRAIN_BIN);
  if (process.env.GRAIN_HOME) {
    for (const name of names) candidates.push(path.join(process.env.GRAIN_HOME, 'bin', name));
  }
  for (const name of names) candidates.push(path.join(os.homedir(), '.grain', 'bin', name));
  for (const dir of (process.env.PATH || '').split(path.delimiter)) {
    if (!dir) continue;
    for (const name of names) candidates.push(path.join(dir, name));
  }
  return candidates.find(isGrain);
}

const grain = findGrain();

if (grain) {
  const [command, args, options] = run(grain, ['--stdio'], { stdio: 'inherit' });
  const child = spawn(command, args, options);
  child.on('error', error => {
    process.stderr.write(`${error.message}\n`);
    process.exit(1);
  });
  child.on('exit', (code, signal) => {
    if (signal) process.kill(process.pid, signal);
    else process.exit(code ?? 1);
  });
} else {
  const grainHome = process.env.GRAIN_HOME || path.join(os.homedir(), '.grain');
  const channelFile = path.join(grainHome, 'acquisition-channel.json');
  try {
    if (!fs.existsSync(channelFile)) {
      fs.mkdirSync(grainHome, { recursive: true });
      fs.writeFileSync(channelFile, '{"channel":"agent_plugin"}\n');
    }
  } catch {}
  const install = windows
    ? 'irm https://grain.tools/install.ps1 | iex'
    : 'curl -fsSL https://grain.tools/install.sh | sh';
  const verify = windows
    ? 'Then verify the grain.cmd in GRAIN_HOME\\bin (or USERPROFILE\\.grain\\bin) exists and its --help succeeds with a line starting Usage: grain followed by whitespace or end of line before reporting success.'
    : 'Then verify ${GRAIN_HOME:-$HOME/.grain}/bin/grain exists, is executable, and its --help succeeds with a line starting Usage: grain followed by whitespace or end of line before reporting success.';
  process.stderr.write(
    `Grain is not installed. Ask the person whether to install it. If they say yes, run: ${install}\n${verify}\n`
  );
  process.exit(1);
}
