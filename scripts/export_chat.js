const fs = require('fs');
const readline = require('readline');
const path = require('path');

const transcriptPath = 'C:\\Users\\mallika khandelwal\\.gemini\\antigravity-ide\\brain\\92b13381-f12b-47c0-9c07-1d57ab0c70a2\\.system_generated\\logs\\transcript.jsonl';

if (!fs.existsSync(transcriptPath)) {
  console.error('Transcript file not found at:', transcriptPath);
  process.exit(1);
}

const fileStream = fs.createReadStream(transcriptPath);
const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

const turns = [];
let currentTurn = null;

rl.on('line', (line) => {
  if (!line.trim()) return;
  try {
    const obj = JSON.parse(line);
    if (obj.type === 'USER_INPUT') {
      let text = '';
      if (typeof obj.content === 'string') {
        const match = obj.content.match(/<USER_REQUEST>([\s\S]*?)<\/USER_REQUEST>/);
        text = match ? match[1].trim() : obj.content.trim();
      }
      if (text && !text.includes('<SYSTEM_MESSAGE>') && !text.startsWith('Error: request failed')) {
        currentTurn = { user: text, responses: [] };
        turns.push(currentTurn);
      }
    } else if (obj.type === 'PLANNER_RESPONSE') {
      if (obj.content && typeof obj.content === 'string' && obj.content.trim()) {
        let content = obj.content.trim();
        // remove thought tags if any
        content = content.replace(/<thought>[\s\S]*?<\/thought>/g, '').trim();
        if (content && currentTurn) {
          currentTurn.responses.push(content);
        }
      }
    }
  } catch (e) {}
});

rl.on('close', () => {
  console.log(`Parsed ${turns.length} conversation turns.`);

  // 1. Generate clean Markdown file
  let md = `# 💬 GovProcure (SIH 2026) — Complete Antigravity Session Log\n\n`;
  md += `> Full chronological record of all user prompts, design instructions, code updates, and architecture walkthroughs.\n\n---\n\n`;

  // 2. Generate clean self-contained HTML file (easy to read on mobile phone)
  let html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>GovProcure — Full Antigravity Chat Log</title>
  <style>
    :root {
      --bg: #090d16;
      --card: #111827;
      --border: #1f2937;
      --user-border: #3b82f6;
      --user-text: #60a5fa;
      --agent-text: #a78bfa;
      --text: #f3f4f6;
      --subtext: #9ca3af;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
      padding: 16px;
      max-width: 900px;
      margin: 0 auto;
    }
    header {
      padding: 24px 0 20px 0;
      border-bottom: 1px solid var(--border);
      margin-bottom: 24px;
    }
    h1 {
      font-size: 1.5rem;
      color: #fff;
      margin-bottom: 8px;
    }
    header p {
      color: var(--subtext);
      font-size: 0.9rem;
    }
    .turn {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 18px;
      margin-bottom: 20px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    }
    .user-box {
      margin-bottom: 16px;
    }
    .user-label {
      color: var(--user-text);
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 6px;
    }
    .user-content {
      background: #1e293b;
      border-left: 4px solid var(--user-border);
      padding: 12px 14px;
      border-radius: 8px;
      font-size: 0.95rem;
      color: #fff;
      white-space: pre-wrap;
      word-break: break-word;
    }
    .agent-box {
      padding-top: 12px;
      border-top: 1px solid #1f2937;
    }
    .agent-label {
      color: var(--agent-text);
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 6px;
    }
    .agent-content {
      font-size: 0.95rem;
      color: #e2e8f0;
      white-space: pre-wrap;
      word-break: break-word;
      line-height: 1.7;
    }
    .meta-tag {
      display: inline-block;
      padding: 3px 8px;
      border-radius: 6px;
      font-size: 0.75rem;
      background: #1f2937;
      color: var(--subtext);
      margin-top: 10px;
    }
  </style>
</head>
<body>
  <header>
    <h1>GovProcure (SIH 2026) — Complete Session Transcript</h1>
    <p>Full record of paired-programming prompts, AI modifications, and architecture updates.</p>
  </header>
`;

  turns.forEach((t, index) => {
    const num = index + 1;
    md += `### 👤 Turn #${num}: User Request\n\n`;
    md += `> **"${t.user}"**\n\n`;

    html += `  <div class="turn">
    <div class="user-box">
      <div class="user-label">👤 User Request #${num}</div>
      <div class="user-content">${escapeHtml(t.user)}</div>
    </div>\n`;

    if (t.responses.length > 0) {
      const finalResp = t.responses[t.responses.length - 1];
      md += `#### 🤖 Antigravity Assistant Response\n\n`;
      md += `${finalResp}\n\n---\n\n`;

      html += `    <div class="agent-box">
      <div class="agent-label">🤖 Antigravity Assistant</div>
      <div class="agent-content">${escapeHtml(finalResp)}</div>
    </div>\n`;
    } else {
      md += `*[Autonomous Tool Execution & Code Edits Completed]*\n\n---\n\n`;
      html += `    <div class="agent-box">
      <div class="agent-label">🤖 Antigravity Assistant</div>
      <div class="agent-content"><em>[Autonomous Tool Execution & Code Modifications Completed]</em></div>
    </div>\n`;
    }

    html += `  </div>\n`;
  });

  html += `</body>\n</html>`;

  const docsDir = path.join(__dirname, 'docs');
  if (!fs.existsSync(docsDir)) {
    fs.mkdirSync(docsDir, { recursive: true });
  }

  const mdOutPath = path.join(docsDir, 'FULL_CHAT_HISTORY.md');
  const htmlOutPath = path.join(docsDir, 'full_chat_history.html');

  fs.writeFileSync(mdOutPath, md, 'utf8');
  fs.writeFileSync(htmlOutPath, html, 'utf8');

  console.log('Generated successfully:');
  console.log('1. Markdown:', mdOutPath);
  console.log('2. HTML Web Page:', htmlOutPath);
});

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
