const { spawn } = require("child_process");
const path = require("path");

console.log("==================================================================");
console.log("🚀 Starting GovProcure — Unified Public Procurement Platform");
console.log("   Government of Maharashtra & DPIIT Startup Ecosystem");
console.log("==================================================================");

const isWindows = process.platform === "win32";
const npmCmd = isWindows ? "npm.cmd" : "npm";

// 1. Start Backend
console.log("⚙️  [1/2] Launching Backend API (Express + SQLite) on http://localhost:5000 ...");
const backend = spawn(npmCmd, ["run", "dev"], {
  cwd: path.join(__dirname, "backend"),
  stdio: "inherit",
  shell: true
});

// 2. Start Frontend
console.log("🎨 [2/2] Launching Frontend Portal (Next.js 14) on http://localhost:3000 ...");
const frontend = spawn(npmCmd, ["run", "dev"], {
  cwd: path.join(__dirname, "frontend"),
  stdio: "inherit",
  shell: true
});

// Clean termination handling
const cleanup = () => {
  console.log("\n🛑 Shutting down GovProcure services...");
  backend.kill();
  frontend.kill();
  process.exit(0);
};

process.on("SIGINT", cleanup);
process.on("SIGTERM", cleanup);
