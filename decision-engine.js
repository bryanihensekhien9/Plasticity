export const ITEMS = Object.freeze({
  bottle: { label: "Bottle", purpose: "drink" },
  cup: { label: "Cup", purpose: "drink" },
  takeaway: { label: "Takeaway container", purpose: "food" },
  plate: { label: "Plate or bowl", purpose: "food" },
  baby: { label: "Baby bottle", purpose: "drink" },
  bucket: { label: "Bucket or pail", purpose: "storage" },
  sachet: { label: "Sachet or food bag", purpose: "food" }
});

export const TEMPERATURES = Object.freeze(["cold", "warm", "hot"]);
export const PURPOSES = Object.freeze(["drink", "food", "storage"]);
export const LIFECYCLES = Object.freeze(["single", "reusable"]);

const EVIDENCE = Object.freeze({
  intendedUse: ["HC-COOKWARE", "FDA-FOOD-CONTACT"],
  damaged: ["HC-COOKWARE"],
  infant: ["INFANT-DEFERRED"],
  editorial: ["PROTOTYPE-EDITORIAL"]
});

export const GUIDANCE_VERSION = "0.1.0";

export function purposeFor(item) {
  return ITEMS[item]?.purpose ?? null;
}

export function makeGuidance(container, temperature, purpose, lifecycle) {
  if (!Object.hasOwn(ITEMS, container)) {
    return unknownGuidance("Plasticity does not recognise this item. It cannot infer its material, food-contact status or intended purpose.");
  }
  if (!TEMPERATURES.includes(temperature) || !PURPOSES.includes(purpose) || !LIFECYCLES.includes(lifecycle)) {
    return unknownGuidance("One or more answers are missing or outside the prototype's supported choices. Do not infer suitability from incomplete information.");
  }

  const item = ITEMS[container];
  const expectedPurpose = purposeFor(container);
  let status = "caution";
  let ruleId = "GENERAL-INTENDED-USE";
  let title = "Check the intended-use label";
  let explanation = "Plasticity cannot identify the plastic type or confirm what this item was designed to hold. Use it only for the purpose stated by its manufacturer.";
  let action = "If the label or intended use is unknown, transfer food or drink to a suitable glass, ceramic or stainless-steel container.";

  if (purpose !== expectedPurpose) {
    status = "alternative";
    ruleId = "PURPOSE-MISMATCH";
    title = "Choose an item made for this use";
    explanation = \`This item is commonly used for \${expectedPurpose}, but you selected \${purpose}. Plasticity cannot confirm that it is suitable for that different use.\`;
    action = "Use a clean container specifically intended for the food, drink or storage task.";
  } else if (container === "baby") {
    ruleId = "INFANT-FEEDING-DEFER";
    title = "Follow infant-feeding instructions";
    explanation = "Infant feeding has specific preparation, cleaning and sterilisation requirements. This general container guide cannot determine whether a bottle or teat is suitable for a particular preparation method.";
    action = "Follow the bottle manufacturer's instructions and current public-health guidance for preparing and storing infant formula. Do not use this prototype to determine formula preparation temperatures.";
  } else if (container === "sachet") {
    status = lifecycle === "reusable" ? "alternative" : "caution";
    ruleId = lifecycle === "reusable" ? "DISPOSABLE-REUSE" : "DISPOSABLE-SINGLE-USE";
    title = lifecycle === "reusable" ? "Do not treat disposable packaging as reusable" : "Use only for its intended single use";
    explanation = "Sachets and food bags vary in material and intended use. This app cannot verify their food-contact approval, heat tolerance or suitability for repeated use.";
    action = "Do not heat in, refill with hot contents, or repeatedly reuse disposable packaging unless the manufacturer explicitly says it is designed for that use.";
  } else if (container === "takeaway" && lifecycle === "reusable") {
    status = "alternative";
    ruleId = "TAKEAWAY-REUSE";
    title = "Avoid assuming takeaway packaging is reusable";
    explanation = "Takeaway packaging may be designed for one particular contact or service, not repeated storage or heating.";
    action = "Transfer leftovers to a clean, reusable food container that is intended for the storage or heating method you plan to use.";
  } else if (container === "bucket") {
    ruleId = "BUCKET-FOOD-CONTACT";
    title = "Confirm it is intended for drinking-water storage";
    explanation = "A household bucket is not automatically a food-contact or drinking-water container. Its material, previous contents and intended use matter.";
    action = "Use a clean, covered container specifically intended for drinking-water storage. Never reuse a container that held chemicals or non-food substances.";
  } else if (temperature === "hot" && lifecycle === "single") {
    status = "alternative";
    ruleId = "HOT-SINGLE-USE";
    title = "Choose a heat-suitable container";
    explanation = "A single-use or unknown plastic item should not be assumed suitable for hot food or drink. Heat can increase the transfer of some substances from food-contact materials, especially when the item is used outside its intended purpose.";
    action = "For hot contents, use glass, ceramic or stainless steel, or use plastic only when its label explicitly permits the specific hot-food or heating use.";
  } else if (temperature === "hot" && lifecycle === "reusable") {
    ruleId = "HOT-REUSABLE-CHECK";
    title = "Check the heat-use instructions";
    explanation = "Reusable does not automatically mean heat-safe. Some plastic products are made for specific hot-food or microwave uses; others are not. Follow the manufacturer's temperature and use instructions.";
    action = "If the item is not explicitly intended for the temperature and method, transfer the contents to glass, ceramic or stainless steel.";
  } else if (lifecycle === "single") {
    ruleId = "SINGLE-USE-REPEAT";
    title = "Keep to the intended single use";
    explanation = "A single-use food-contact item should not be assumed suitable for repeated storage, washing or heating. The original packaging instructions determine its intended use.";
    action = "Use once as directed. For leftovers or repeated use, choose a container manufactured for reuse.";
  } else {
    ruleId = "REUSABLE-INSTRUCTIONS";
    title = "Use within the manufacturer's instructions";
    explanation = "A reusable label is not a universal safety guarantee. Intended food type, temperature, cleaning method and visible condition all matter.";
    action = "Follow the label, avoid use beyond its stated purpose, and replace the item if it is cracked, deeply scratched, warped, badly stained or has an unusual persistent smell.";
  }

  if (temperature === "warm" && status !== "alternative" && container !== "baby") {
    explanation += " Warm contents can still be outside a product's intended range; check the label rather than relying on temperature alone.";
  }

  const evidenceIds = container === "baby" ? EVIDENCE.infant :
    ruleId === "REUSABLE-INSTRUCTIONS" ? EVIDENCE.damaged :
    ruleId === "PURPOSE-MISMATCH" || ruleId.includes("HOT") ||
    ruleId.includes("SINGLE") || ruleId.includes("REUSE") || ruleId.includes("BUCKET")
      ? [...EVIDENCE.intendedUse, ...EVIDENCE.editorial]
      : EVIDENCE.intendedUse;

  return {
    status, ruleId, title, explanation, action,
    itemLabel: item.label,
    evidenceIds: [...evidenceIds],
    limitations: ["Cannot identify polymer, additives, coatings or contamination", "Cannot verify food-contact approval or manufacturer instructions", "Not a safety certification or public-health assessment"]
  };
}

function unknownGuidance(explanation) {
  return {
    status: "caution",
    ruleId: "UNKNOWN-INPUT",
    title: "Check the item before use",
    explanation,
    action: "Do not use the item for food or drink until its material and intended use are known. Choose a clearly intended food-contact container instead.",
    itemLabel: "Unknown item",
    evidenceIds: ["HC-COOKWARE", "FDA-FOOD-CONTACT", "PROTOTYPE-EDITORIAL"],
    limitations: ["Input is unsupported or incomplete", "Cannot identify material or intended use", "Not a safety certification or public-health assessment"]
  };
}
