const config = window.__MITWA_CONFIG__ || {};

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("#site-nav");
menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
});
nav?.addEventListener("click", () => {
  menuButton?.setAttribute("aria-expanded", "false");
  nav.classList.remove("open");
});

document.querySelector("[data-quick-exit]")?.addEventListener("click", () => {
  sessionStorage.clear();
  window.location.replace("https://www.bbc.co.uk/weather");
});

const modeButtons = [...document.querySelectorAll("[data-mode]")];
const modeStatus = document.querySelector(".mode-status");
function selectMode(selected) {
  modeButtons.forEach((button) => {
    const active = button.dataset.mode === selected;
    button.classList.toggle("active", active);
    button.setAttribute("aria-checked", String(active));
  });
  if (selected === "device") {
    localStorage.setItem("mitwa-privacy-mode", "device");
    modeStatus.textContent = "Device-save mode is on. Only your privacy preference is stored in this prototype.";
  } else {
    localStorage.removeItem("mitwa-privacy-mode");
    modeStatus.textContent = "No-history mode is on.";
  }
}
modeButtons.forEach((button) => button.addEventListener("click", () => selectMode(button.dataset.mode)));
selectMode(localStorage.getItem("mitwa-privacy-mode") === "device" ? "device" : "none");
document.querySelector("[data-clear]")?.addEventListener("click", () => {
  localStorage.removeItem("mitwa-privacy-mode");
  sessionStorage.clear();
  selectMode("none");
  modeStatus.textContent = "Session and prototype preferences cleared.";
});

const answers = {
  test: {
    title: "Testing depends on what happened and when.",
    body: "A sexual-health professional or verified service can help choose the right tests and timing. If you have severe symptoms, may be pregnant, or are worried about a recent HIV exposure, use an urgent route instead of waiting.",
    urgency: "Information"
  },
  exposure: {
    title: "Seek urgent professional advice now.",
    body: "PEP is time-critical. Contact an urgent sexual-health service, NHS urgent care, or A&E now. This prototype cannot assess eligibility or recommend medication.",
    urgency: "Urgent action"
  },
  privacy: {
    title: "You choose what this prototype remembers.",
    body: "No-history mode keeps no conversation record. Device-save mode currently stores only the privacy-mode preference in this browser. Do not enter personal or medical information in this prototype.",
    urgency: "Privacy"
  }
};

const answerPanel = document.querySelector(".answer");
document.querySelectorAll("[data-prompt]").forEach((button) => button.addEventListener("click", () => {
  const answer = answers[button.dataset.prompt];
  answerPanel.hidden = false;
  answerPanel.querySelector("[data-answer-title]").textContent = answer.title;
  answerPanel.querySelector("[data-answer-body]").textContent = answer.body;
  answerPanel.querySelector("[data-answer-urgency]").textContent = answer.urgency;
  answerPanel.focus?.();
}));

document.querySelectorAll("[data-route]").forEach((button) => button.addEventListener("click", () => {
  document.querySelector("#ask")?.scrollIntoView({ behavior: "smooth" });
  const label = button.dataset.route;
  document.querySelector(".panel-label").textContent = `${label}: choose the closest question below`;
}));

const nationLinks = {
  England: ["NHS sexual health services", "https://www.nhs.uk/nhs-services/sexual-health-services/"],
  Scotland: ["NHS inform sexual health", "https://www.nhsinform.scot/healthy-living/sexual-health/"],
  Wales: ["NHS Wales sexual health", "https://111.wales.nhs.uk/encyclopaedia/s/article/sexualhealth/"],
  "Northern Ireland": ["nidirect sexual health", "https://www.nidirect.gov.uk/articles/sexual-health"]
};
document.querySelector("[data-care-form]")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const nation = form.get("nation");
  const need = form.get("need");
  const [label, url] = nationLinks[nation];
  const result = document.querySelector("[data-care-result]");
  result.hidden = false;
  result.innerHTML = `<h3>${need}: a starting point in ${nation}</h3><p>Use the official national information service below. Confirm opening hours and eligibility directly. If the situation is urgent or someone is in immediate danger, use urgent care or call 999.</p><a href="${url}" rel="noreferrer">Open ${label} →</a>`;
});

function escapeHtml(value = "") {
  return String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character]);
}

async function loadApprovedContent() {
  const status = document.querySelector("[data-content-status]");
  if (!config.sanityProjectId || config.sanityProjectId === "replace-me") return;
  const query = `*[_type == "clinicalContent" && status == "published" && approval.status == "approved"] | order(publishedAt desc)[0...3]{title,summary,topic,jurisdiction,"reviewDate": approval.reviewDate}`;
  const endpoint = `https://${config.sanityProjectId}.api.sanity.io/v${config.sanityApiVersion}/data/query/${config.sanityDataset}?query=${encodeURIComponent(query)}`;
  try {
    const response = await fetch(endpoint, { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Content request failed");
    const { result } = await response.json();
    if (!Array.isArray(result) || !result.length) return;
    document.querySelector("[data-content-grid]").innerHTML = result.map((item) => `<article class="content-card"><p class="tag">${escapeHtml(item.topic)}</p><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.summary)}</p><footer><span>${escapeHtml(item.jurisdiction)}</span><span>Reviewed ${escapeHtml(item.reviewDate)}</span></footer></article>`).join("");
    status.textContent = "Showing approved content supplied by Sanity.";
  } catch {
    status.textContent = "Approved content is temporarily unavailable. Showing bundled prototype content.";
  }
}

loadApprovedContent();
