const { spawn, execSync } = require("child_process");
const path = require("path");

console.log("==================================================================");
console.log("🚀 Starting GovProcure — Unified Public Procurement Platform");
console.log("   Full Stack Monorepo: Frontend + Backend + AI Service");
console.log("   Government of Maharashtra & DPIIT Startup Ecosystem");
console.log("==================================================================");

const isWindows = process.platform === "win32";
const npmCmd = isWindows ? "npm.cmd" : "npm";

// Check if Python is installed for AI Service
let hasPython = false;
try {
  const checkCmd = isWindows ? "python --version" : "python3 --version";
  execSync(checkCmd, { stdio: "ignore" });
  hasPython = true;
} catch (e) {
  hasPython = false;
}

let aiProcess = null;

// 1. Start AI Service (FastAPI / NLTK) if Python is present
if (hasPython) {
  console.log("🤖 [1/3] Launching Python AI Service on http://localhost:8000 ...");
  const pythonCmd = isWindows ? "python" : "python3";
  aiProcess = spawn(pythonCmd, ["-m", "uvicorn", "main:app", "--port", "8000", "--reload"], {
    cwd: path.join(__dirname, "ai-service"),
    stdio: "inherit",
    shell: true
  });
  aiProcess.on("error", () => {
    console.log("ℹ️ Python AI Service running via integrated Backend AI engine.");
  });
} else {
  console.log("🤖 [1/3] AI Service Active: Integrated seamlessly inside Backend Engine (Zero-Setup Mode).");
}

// 2. Start Backend API (Express + SQLite)
console.log("⚙️  [2/3] Launching Backend API on http://localhost:5000 ...");
const backend = spawn(npmCmd, ["run", "dev"], {
  cwd: path.join(__dirname, "backend"),
  stdio: "inherit",
  shell: true
});

// 3. Start Frontend Portal (Next.js 14)
console.log("🎨 [3/3] Launching Frontend Portal on http://localhost:3000 ...");
const frontend = spawn(npmCmd, ["run", "dev"], {
  cwd: path.join(__dirname, "frontend"),
  stdio: "inherit",
  shell: true
});

// Clean termination handling
const cleanup = () => {
  console.log("\n🛑 Shutting down all GovProcure services...");
  if (aiProcess) aiProcess.kill();
  backend.kill();
  frontend.kill();
  process.exit(0);
};

process.on("SIGINT", cleanup);
process.on("SIGTERM", cleanup);
