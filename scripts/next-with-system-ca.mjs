import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const command = process.argv[2] || "dev";
const args = process.argv.slice(3);
const nodeOptions = process.env.NODE_OPTIONS ? `${process.env.NODE_OPTIONS} --use-system-ca` : "--use-system-ca";
const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");

const child = spawn(process.execPath, [nextBin, command, ...args], {
  stdio: "inherit",
  env: {
    ...process.env,
    NODE_OPTIONS: nodeOptions,
  },
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 0);
});
