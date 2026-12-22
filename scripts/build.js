const { spawnSync } = require("node:child_process");
const path = require("node:path");

const root = process.cwd();
const env = {
  ...process.env,
  NODE_ENV: "production",
};

function runNodeScript(relativeScript, args) {
  const scriptPath = path.join(root, relativeScript);
  const result = spawnSync(process.execPath, [scriptPath, ...args], {
    stdio: "inherit",
    env,
  });
  if (result.error) {
    console.error(result.error);
    process.exit(1);
  }
  if (result.status !== 0) {
    process.exit(result.status || 1);
  }
}

runNodeScript("node_modules/prisma/build/index.js", ["generate"]);
runNodeScript("node_modules/next/dist/bin/next", ["build"]);
