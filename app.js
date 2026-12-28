import { ITEMS, makeGuidance, purposeFor } from "./decision-engine.js";

const state = { container: null, temperature: "cold", purpose: "drink", lifecycle: "single" };
const screens = [1, 2, 3].map(n => document.getElementById(\`screen-\${n}\`));

function showScreen(number) {
  screens.forEach((screen, index) => { screen.hidden = index + 1 !== number; });
  document.querySelectorAll("[data-progress]").forEach(step => {
    const n = Number(step.dataset.progress);
    step.classList.toggle("is-current", n === number);
    step.classList.toggle("is-done", n < number);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderGuidance() {
  const result = makeGuidance(state.container, state.temperature, state.purpose, state.lifecycle);
  const statusText = result.status === "alternative" ? "A BETTER ALTERNATIVE" : "CHECK AND USE WITH CARE";
  const summary = [
    result.itemLabel,
    state.temperature[0].toUpperCase() + state.temperature.slice(1),
    state.purpose[0].toUpperCase() + state.purpose.slice(1),
    state.lifecycle === "single" ? "Single-use" : "Reusable"
  ];
  const sourceList = result.evidenceIds.map(id => \`<li>\${id}</li>\`).join("");
  document.getElementById("result-content").innerHTML = \`
    <div class="result-card \${result.status === "alternative" ? "status-alternative" : "status-caution"}">
      <div class="result-label">\${statusText}</div>
      <h2>\${result.title}</h2>
      <p>\${result.explanation}</p>
      <p class="action-line">A practical next step: \${result.action}</p>
      <div class="answer-summary">\${summary.map(value => \`<span>\${value}</span>\`).join("")}</div>
      <p class="evidence-note"><strong>Rule:</strong> \${result.ruleId} · <strong>Evidence references:</strong> \${result.evidenceIds.join(", ")}</p>
    </div>\`;
  showScreen(3);
}

function reset() {
  state.container = null;
  state.temperature = "cold";
  state.purpose = "drink";
  state.lifecycle = "single";
  document.querySelectorAll(".choice-card").forEach(button => button.setAttribute("aria-pressed", "false"));
  document.querySelector('input[name="temperature"][value="cold"]').checked = true;
  document.querySelector('input[name="purpose"][value="drink"]').checked = true;
  document.querySelector('input[name="lifecycle"][value="single"]').checked = true;
  document.getElementById("to-context").disabled = true;
  document.getElementById("share-status").textContent = "";
  showScreen(1);
}

document.getElementById("container-choices").addEventListener("click", event => {
  const button = event.target.closest("[data-container]");
  if (!button) return;
  state.container = button.dataset.container;
  document.querySelectorAll(".choice-card").forEach(card => card.setAttribute("aria-pressed", String(card === button)));
  document.getElementById("to-context").disabled = false;
  const inferredPurpose = purposeFor(state.container);
  document.querySelectorAll('input[name="purpose"]').forEach(input => { input.checked = input.value === inferredPurpose; });
  state.purpose = inferredPurpose;
});

document.getElementById("to-context").addEventListener("click", () => {
  if (state.container) showScreen(2);
});
document.getElementById("back-to-identify").addEventListener("click", () => showScreen(1));
document.getElementById("show-guidance").addEventListener("click", () => {
  state.temperature = document.querySelector('input[name="temperature"]:checked').value;
  state.purpose = document.querySelector('input[name="purpose"]:checked').value;
  state.lifecycle = document.querySelector('input[name="lifecycle"]:checked').value;
  renderGuidance();
});
document.getElementById("edit-answers").addEventListener("click", () => showScreen(2));
document.getElementById("start-over").addEventListener("click", reset);

document.getElementById("share-guidance").addEventListener("click", async () => {
  const guidance = makeGuidance(state.container, state.temperature, state.purpose, state.lifecycle);
  const text = \`Plasticity guidance for \${guidance.itemLabel}: \${guidance.title}. \${guidance.explanation} Practical next step: \${guidance.action} This is an educational prototype, not a safety certification. \${location.href}\`;
  const status = document.getElementById("share-status");
  try {
    if (navigator.share) {
      await navigator.share({ title: "Plasticity guidance", text });
      status.textContent = "Share sheet opened.";
    } else if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      status.textContent = "Guidance copied to clipboard.";
    } else {
      status.textContent = "Sharing is not available in this browser. You can copy the guidance text manually.";
    }
  } catch (error) {
    if (error.name !== "AbortError") status.textContent = "Unable to share right now.";
  }
});

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
}
