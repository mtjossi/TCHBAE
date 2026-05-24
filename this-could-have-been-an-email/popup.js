const STORAGE_KEY = "tchbae_stats";

let currentDuration = 90;
let lastIdx = -1;

function getRandomItem(items) {
  let idx;
  do {
    idx = Math.floor(Math.random() * items.length);
  } while (idx === lastIdx && items.length > 1);
  lastIdx = idx;
  return items[idx];
}

function pickEquivalent() {
  const group = equivalents.find(g => g.label === durationLabel(currentDuration));
  if (!group) return "Something incredible, probably.";
  return getRandomItem(group.items);
}

function durationLabel(minutes) {
  const map = { 15: "15 minutes", 30: "30 minutes", 45: "45 minutes", 60: "1 hour", 90: "1.5 hours" };
  return map[minutes] || "1.5 hours";
}

function renderResult() {
  const text = pickEquivalent();
  const el = document.getElementById("result-text");
  el.textContent = text;
  el.classList.remove("fade-in");
  void el.offsetWidth;
  el.classList.add("fade-in");
}

function setActiveDuration(minutes) {
  currentDuration = minutes;
  document.querySelectorAll(".duration-btn").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.minutes) === minutes);
  });
  lastIdx = -1;
  renderResult();
}

async function loadStats() {
  const data = await chrome.storage.local.get(STORAGE_KEY);
  return data[STORAGE_KEY] || { rerolls: 0, complaints: 0 };
}

async function saveStats(stats) {
  await chrome.storage.local.set({ [STORAGE_KEY]: stats });
}

async function incrementReroll() {
  const stats = await loadStats();
  stats.rerolls += 1;
  await saveStats(stats);
  renderStats(stats);
}

async function incrementComplaint() {
  const stats = await loadStats();
  stats.complaints += 1;
  await saveStats(stats);
  renderStats(stats);
}

function renderStats(stats) {
  document.getElementById("stats").textContent =
    `${stats.rerolls} re-rolls · ${stats.complaints} loud complaints`;
}

function showComplainOverlay() {
  const overlay = document.createElement("div");
  overlay.className = "complain-overlay";
  overlay.innerHTML = `
    <h2>📢</h2>
    <p>THIS COULD HAVE BEEN AN EMAIL!!!</p>
    <button id="dismiss-complain">Okay, I feel better</button>
  `;
  document.body.appendChild(overlay);

  overlay.querySelector("#dismiss-complain").addEventListener("click", () => {
    overlay.remove();
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  renderResult();

  const stats = await loadStats();
  renderStats(stats);

  document.querySelectorAll(".duration-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      setActiveDuration(Number(btn.dataset.minutes));
    });
  });

  document.getElementById("reroll-btn").addEventListener("click", () => {
    renderResult();
    incrementReroll();
  });

  document.getElementById("complain-btn").addEventListener("click", () => {
    showComplainOverlay();
    incrementComplaint();
  });
});
