const API = "http://127.0.0.1:8000/api";
let currentChallenge = null;
let memoryOpen = false;

// ─── FETCH CHALLENGE ───────────────────────────────────────
async function fetchChallenge() {
  const userId = localStorage.getItem("codesage_user");
  const language =
    document.getElementById("language-select")?.value || "python";

  document.getElementById("problem-title").textContent =
    "Loading your personalized challenge...";
  document.getElementById("problem-desc").textContent = "";
  document.getElementById("topic-badge").textContent = "...";

  try {
    const res = await fetch(`${API}/challenge`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: userId, language, difficulty: "medium" }),
    });
    const data = await res.json();
    currentChallenge = data.challenge;

    document.getElementById("problem-title").textContent =
      currentChallenge.title;
    document.getElementById("problem-desc").textContent =
      currentChallenge.description;
    document.getElementById("problem-example").textContent =
      "📌 " + currentChallenge.examples;
    document.getElementById("topic-badge").textContent = currentChallenge.topic;

    addMessage(
      "mentor",
      `Here's your personalized challenge! I picked this based on what I know about you. Good luck 💪`,
    );
  } catch (err) {
    document.getElementById("problem-title").textContent =
      "Failed to load challenge";
    document.getElementById("problem-desc").textContent =
      "Make sure your backend is running on port 8000";
    addMessage(
      "mentor",
      "⚠️ Backend not responding. Make sure uvicorn is running!",
    );
  }
}

// ─── SUBMIT CODE ───────────────────────────────────────────
async function handleSubmit() {
  const userId = localStorage.getItem("codesage_user");
  const code = document.getElementById("code-editor").value;
  const language = document.getElementById("language-select").value;
  const btn = document.getElementById("submit-btn");

  if (!code.trim() || !currentChallenge) return;

  btn.disabled = true;
  btn.textContent = "🤔 CodeSage is thinking...";
  addMessage("user", "📤 Submitted my solution...");

  try {
    const res = await fetch(`${API}/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: userId,
        code,
        language,
        problem_id: currentChallenge.problem_id,
        problem_title: currentChallenge.title,
      }),
    });
    const data = await res.json();

    if (data.mistake_type === "none") {
      addMessage("mentor", `✅ ${data.feedback}`);
    } else if (data.mistake_type === "problem_mismatch") {
      addMessage("mentor", `⚠️ Problem mismatch: ${data.feedback}`);
    } else {
      addMessage("mentor", `❌ ${data.feedback}`);
    }

    awardXP(25);

    if (data.mistake_type && data.mistake_type !== "none") {
      addMessage("tag", `🏷️ Mistake saved to memory: ${data.mistake_type}`);

      // 👉 BEFORE message
      addMessage(
        "mentor",
        `🧠 Before: You often made ${data.mistake_type} mistakes`,
      );

      // 👉 NOW message (simple logic)
      addMessage(
        "mentor",
        `📈 Now: You're still working on ${data.mistake_type} — let's improve this!`,
      );
    }
  } catch (err) {
    addMessage("mentor", "⚠️ Submission failed. Is the backend running?");
  }

  btn.disabled = false;
  btn.textContent = "🚀 Submit for Review";
}

// ─── MEMORY TOGGLE ─────────────────────────────────────────
async function toggleMemory() {
  const userId = localStorage.getItem("codesage_user");
  const content = document.getElementById("memory-content");
  const btn = document.querySelector(".memory-toggle");

  if (memoryOpen) {
    content.classList.remove("open");
    btn.textContent = "▶ What CodeSage remembers about you";
    memoryOpen = false;
    return;
  }

  btn.textContent = "⏳ Loading memory...";

  try {
    const res = await fetch(`${API}/memory`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: userId }),
    });
    const data = await res.json();
    content.textContent = data.memory || "No mistakes recorded yet!";
    content.classList.add("open");
    btn.textContent = "▼ Hide Memory";
    memoryOpen = true;
  } catch {
    content.textContent = "Could not load memory.";
    content.classList.add("open");
    memoryOpen = true;
  }
}

// ─── GROWTH REPORT ─────────────────────────────────────────
async function fetchReport() {
  const userId = localStorage.getItem("codesage_user");
  const btn = document.getElementById("report-btn");
  const loading = document.getElementById("report-loading");
  const error = document.getElementById("report-error");
  const output = document.getElementById("report-output");

  btn.disabled = true;
  loading.style.display = "block";
  error.style.display = "none";
  output.innerHTML = "";

  try {
    const res = await fetch(`${API}/report`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: userId }),
    });
    const data = await res.json();
    loading.style.display = "none";

    if (!data.ready) {
      output.innerHTML = `
        <div class="report-card">
          <p>${data.report}</p>
        </div>`;
      btn.disabled = false;
      return;
    }

    const r = data.report;
    output.innerHTML = `
      <div class="report-card">
        <h3 style="color:#58a6ff">📋 Summary</h3>
        <p>${r.summary}</p>
      </div>

      <div class="grid-2">
        <div class="report-card" style="border-color:#f8514933">
          <h3 style="color:#f85149">⚠️ Weak Areas</h3>
          <div class="tag-list">
            ${r.top_weaknesses?.map((w) => `<div class="tag-weak">${w}</div>`).join("") || ""}
          </div>
        </div>
        <div class="report-card" style="border-color:#3fb95033">
          <h3 style="color:#3fb950">✅ Strengths</h3>
          <div class="tag-list">
            ${r.top_strengths?.map((s) => `<div class="tag-strong">${s}</div>`).join("") || ""}
          </div>
        </div>
      </div>

      <div class="report-card" style="border-color:#1f6feb">
        <h3 style="color:#58a6ff">🎯 What to Practice Next</h3>
        <p>${r.recommendation}</p>
      </div>

      <div class="report-card mentor-msg">
        <h3 style="color:#8b949e; font-size:0.8rem">💬 MESSAGE FROM CODESAGE</h3>
        <p>"${r.mentor_message}"</p>
      </div>
    `;
  } catch (err) {
    loading.style.display = "none";
    error.style.display = "block";
    error.textContent = "Could not load report. Make sure backend is running.";
  }

  btn.disabled = false;
}

// ─── HELPER: Add chat message ──────────────────────────────
function addMessage(role, text) {
  const container = document.getElementById("chat-messages");
  if (!container) return;

  const div = document.createElement("div");
  div.className = `msg msg-${role}`;
  div.textContent = text;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}
