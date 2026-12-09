const API_BASE = "";

const apiStatusEl = document.getElementById("apiStatus");
const randomOutputEl = document.getElementById("randomOutput");
const addFactFormEl = document.getElementById("addFactForm");
const formFeedbackEl = document.getElementById("formFeedback");
const factsListEl = document.getElementById("factsList");
const refreshFactsBtnEl = document.getElementById("refreshFactsBtn");

async function checkHealth() {
  try {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    apiStatusEl.textContent = `API Status: ${data.status.toUpperCase()} (uptime: ${data.uptimeSeconds}s)`;
  } catch (err) {
    apiStatusEl.textContent = `API Status: Unreachable (${err.message})`;
  }
}

function formatRandomItem(item) {
  if (item.fact) {
    return `<strong>Fact #${item.id}:</strong> ${escapeHtml(item.fact)} <span class="badge">${escapeHtml(item.category || "general")}</span>`;
  }
  if (item.quote) {
    return `<strong>Quote #${item.id}:</strong> "${escapeHtml(item.quote)}" — <em>${escapeHtml(item.author)}</em>`;
  }
  if (item.setup) {
    return `<strong>Joke #${item.id}:</strong> ${escapeHtml(item.setup)}<br /><strong>Punchline:</strong> ${escapeHtml(item.punchline)}`;
  }
  if (item.tip) {
    return `<strong>Tip #${item.id}:</strong> ${escapeHtml(item.tip)} <span class="badge">${escapeHtml(item.topic || "tip")}</span>`;
  }
  return `<pre>${escapeHtml(JSON.stringify(item, null, 2))}</pre>`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function fetchRandom(endpoint) {
  randomOutputEl.textContent = "Loading...";
  try {
    const res = await fetch(`${API_BASE}${endpoint}`);
    const json = await res.json();
    if (!res.ok) {
      randomOutputEl.textContent = `Error: ${json.message || res.status}`;
      return;
    }
    randomOutputEl.innerHTML = formatRandomItem(json.data);
  } catch (err) {
    randomOutputEl.textContent = `Failed to fetch: ${err.message}`;
  }
}

async function loadFacts() {
  factsListEl.innerHTML = "<li>Loading facts...</li>";
  try {
    const res = await fetch(`${API_BASE}/api/facts`);
    const json = await res.json();
    if (!res.ok) {
      factsListEl.innerHTML = `<li>Error loading facts: ${escapeHtml(json.message || res.status)}</li>`;
      return;
    }

    const items = json.data || [];
    if (items.length === 0) {
      factsListEl.innerHTML = "<li>No facts found.</li>";
      return;
    }

    factsListEl.innerHTML = "";
    items.forEach((item) => {
      const li = document.createElement("li");

      const textSpan = document.createElement("span");
      textSpan.innerHTML = `<strong>#${item.id}</strong> ${escapeHtml(item.fact)} <span class="badge">${escapeHtml(item.category || "general")}</span>`;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "delete-btn";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => deleteFact(item.id));

      li.appendChild(textSpan);
      li.appendChild(delBtn);
      factsListEl.appendChild(li);
    });
  } catch (err) {
    factsListEl.innerHTML = `<li>Network error: ${escapeHtml(err.message)}</li>`;
  }
}

async function deleteFact(id) {
  try {
    const res = await fetch(`${API_BASE}/api/facts/${id}`, {
      method: "DELETE"
    });
    const json = await res.json();
    if (!res.ok) {
      formFeedbackEl.textContent = `Could not delete #${id}: ${json.message || res.status}`;
      return;
    }
    formFeedbackEl.textContent = `Deleted fact #${id}.`;
    await loadFacts();
  } catch (err) {
    formFeedbackEl.textContent = `Delete failed: ${err.message}`;
  }
}

document.querySelectorAll("[data-endpoint]").forEach((btn) => {
  btn.addEventListener("click", () => {
    fetchRandom(btn.getAttribute("data-endpoint"));
  });
});

addFactFormEl.addEventListener("submit", async (e) => {
  e.preventDefault();
  const factInput = document.getElementById("factText");
  const categoryInput = document.getElementById("factCategory");

  const fact = factInput.value.trim();
  const category = categoryInput.value.trim();
  if (!fact) return;

  const payload = category ? { fact, category } : { fact };

  try {
    const res = await fetch(`${API_BASE}/api/facts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const json = await res.json();

    if (!res.ok) {
      formFeedbackEl.textContent = `Error: ${json.message || res.status}`;
      return;
    }

    formFeedbackEl.textContent = `Added fact #${json.data.id} (in-memory only).`;
    factInput.value = "";
    categoryInput.value = "";
    await loadFacts();
  } catch (err) {
    formFeedbackEl.textContent = `Failed to add fact: ${err.message}`;
  }
});

refreshFactsBtnEl.addEventListener("click", loadFacts);

checkHealth();
loadFacts();
