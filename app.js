const ITEMS = {
  bottle: { label: "Bottle", purpose: "drink" },
  cup: { label: "Cup", purpose: "drink" },
  takeaway: { label: "Takeaway container", purpose: "food" },
  plate: { label: "Plate or bowl", purpose: "food" },
  baby: { label: "Baby bottle", purpose: "drink" },
  bucket: { label: "Bucket or pail", purpose: "storage" },
  sachet: { label: "Sachet or food bag", purpose: "food" }
};

const state = { container: null, temperature: "cold", purpose: "drink", lifecycle: "single" };
const screens = [1, 2, 3].map(n => document.getElementById(`screen-${n}`));

function showScreen(number) {
  screens.forEach((screen, index) => { screen.hidden = index + 1 !== number; });
  document.querySelectorAll("[data-progress]").forEach(step => {
    const n = Number(step.dataset.progress);
    step.classList.toggle("is-current", n === number);
    step.classList.toggle("is-done", n < number);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function purposeFor(item) {
  return item === "bucket" ? "storage" : ITEMS[item].purpose;
}

function makeGuidance(container, temperature, purpose, lifecycle) {
  const item = ITEMS[container];
  const expectedPurpose = purposeFor(container);
  const mismatchedPurpose = purpose !== expectedPurpose;
  let status = "caution";
  let title = "Check the intended-use label";
  let explanation = "Plasticity cannot identify the plastic type or confirm what this item was designed to hold. Use it only for the purpose stated by its manufacturer.";
  let action = "If the label or intended use is unknown, transfer food or drink to a suitable glass, ceramic or stainless-steel container.";

  if (mismatchedPurpose) {
    status = "alternative";
    title = "Choose an item made for this use";
    explanation = `This item is commonly used for ${expectedPurpose}, but you selected ${purpose}. Plasticity cannot confirm that it is suitable for that different use.`;
    action = "Use a clean container specifically intended for the food, drink or storage task.";
  } else if (container === "baby") {
    status = "caution";
    title = "Follow infant-feeding instructions";
    explanation = "Infant feeding has specific preparation, cleaning and sterilisation requirements. This general container guide cannot determine whether a bottle or teat is suitable for a particular preparation method.";
    action = "Follow the bottle manufacturer's instructions and current public-health guidance for preparing and storing infant formula. Do not use this prototype to determine formula preparation temperatures.";
  } else if (container === "sachet") {
    status = lifecycle === "reusable" ? "alternative" : "caution";
    title = lifecycle === "reusable" ? "Do not treat disposable packaging as reusable" : "Use only for its intended single use";
    explanation = "Sachets and food bags vary in material and intended use. This app cannot verify their food-contact approval, heat tolerance or suitability for repeated use.";
    action = "Do not heat in, refill with hot contents, or repeatedly reuse disposable packaging unless the manufacturer explicitly says it is designed for that use.";
  } else if (container === "takeaway" && lifecycle === "reusable") {
    status = "alternative";
    title = "Avoid assuming takeaway packaging is reusable";
    explanation = "Takeaway packaging may be designed for one particular contact or service, not repeated storage or heating.";
    action = "Transfer leftovers to a clean, reusable food container that is intended for the storage or heating method you plan to use.";
  } else if (container === "bucket") {
    status = "caution";
    title = "Confirm it is intended for drinking-water storage";
    explanation = "A household bucket is not automatically a food-contact or drinking-water container. Its material, previous contents and intended use matter.";
    action = "Use a clean, covered container specifically intended for drinking-water storage. Never reuse a container that held chemicals or non-food substances.";
  } else if (temperature === "hot" && lifecycle === "single") {
    status = "alternative";
    title = "Choose a heat-suitable container";
    explanation = "A single-use or unknown plastic item should not be assumed suitable for hot food or drink. Heat can increase the transfer of some substances from food-contact materials, especially when the item is used outside its intended purpose.";
    action = "For hot contents, use glass, ceramic or stainless steel, or use plastic only when its label explicitly permits the specific hot-food or heating use.";
  } else if (temperature === "hot" && lifecycle === "reusable") {
    status = "caution";
    title = "Check the heat-use instructions";
    explanation = "Reusable does not automatically mean heat-safe. Some plastic products are made for specific hot-food or microwave uses; others are not. Follow the manufacturer's temperature and use instructions.";
    action = "If the item is not explicitly intended for the temperature and method, transfer the contents to glass, ceramic or stainless steel.";
  } else if (lifecycle === "single") {
    status = "caution";
    title = "Keep to the intended single use";
    explanation = "A single-use food-contact item should not be assumed suitable for repeated storage, washing or heating. The original packaging instructions determine its intended use.";
    action = "Use once as directed. For leftovers or repeated use, choose a container manufactured for reuse.";
  } else {
    status = "caution";
    title = "Use within the manufacturer's instructions";
    explanation = "A reusable label is not a universal safety guarantee. Intended food type, temperature, cleaning method and visible condition all matter.";
    action = "Follow the label, avoid use beyond its stated purpose, and replace the item if it is cracked, deeply scratched, warped, badly stained or has an unusual persistent smell.";
  }

  if (temperature === "warm" && status !== "alternative" && container !== "baby") {
    explanation += " Warm contents can still be outside a product's intended range; check the label rather than relying on temperature alone.";
  }

  return { status, title, explanation, action, itemLabel: item.label };
}

function renderGuidance() {
  const result = makeGuidance(state.container, state.temperature, state.purpose, state.lifecycle);
  const statusText = result.status === "alternative" ? "A BETTER ALTERNATIVE" : "CHECK AND USE WITH CARE";
  const summary = [
    ITEMS[state.container].label,
    state.temperature[0].toUpperCase() + state.temperature.slice(1),
    state.purpose[0].toUpperCase() + state.purpose.slice(1),
    state.lifecycle === "single" ? "Single-use" : "Reusable"
  ];
  document.getElementById("result-content").innerHTML = `
    <div class="result-card ${result.status === "alternative" ? "status-alternative" : "status-caution"}">
      <div class="result-label">${statusText}</div>
      <h2>${result.title}</h2>
      <p>${result.explanation}</p>
      <p class="action-line">A practical next step: ${result.action}</p>
      <div class="answer-summary">${summary.map(value => `<span>${value}</span>`).join("")}</div>
    </div>`;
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
  state.purpose = purposeFor(state.container);
  document.querySelectorAll('input[name="purpose"]').forEach(input => { input.checked = input.value === state.purpose; });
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
  const text = `Plasticity guidance for ${ITEMS[state.container].label}: ${guidance.title}. ${guidance.explanation} Practical next step: ${guidance.action} This is an educational prototype, not a safety certification. ${location.href}`;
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
