const DEFAULT_TARGETS = [
  { id: "x", name: "X (Twitter)", type: "x", url: "https://x.com", limit: 140, locked: true, checked: true },
  { id: "bsky", name: "Bluesky", type: "bsky", url: "https://bsky.app", limit: 300, locked: true, checked: true },
  { id: "facebook", name: "Facebook (URL共有)", type: "facebook", url: "https://www.facebook.com", limit: 5000, locked: true, checked: false }
];

const MAX_SAFE_URL_LENGTH = 600;

const I18N = {
  ja: {
    placeholder: "投稿内容を入力...",
    charUnit: "文字",
    ready: "送信可能",
    over: "選択中の宛先で文字数超過あり",
    warn: "上限まで残り1割以内（黄色注意）",
    sendBtn: "コピーしてSNSを開く",
    copyOnlyBtn: "コピーのみ",
    optionsBtn: "設定",
    copied: "クリップボードにコピーしました",
    sent: "クリップボードにコピー＆選択SNSを開きました",
    fallbackSent: "コピー完了（長文のため一部はサイトのみ開きました）",
    badgeOver: (len, limit) => `超過 (${len}/${limit})`,
    badgeWarn: (rem) => `残り${rem}文字`
  },
  en: {
    placeholder: "Enter post text...",
    charUnit: "chars",
    ready: "Ready to share",
    over: "Character limit exceeded on selected targets",
    warn: "Within 10% of character limit",
    sendBtn: "Copy & Open SNS",
    copyOnlyBtn: "Copy Only",
    optionsBtn: "Settings",
    copied: "Copied to clipboard",
    sent: "Copied to clipboard & opened selected SNS",
    fallbackSent: "Copied (opened base URL for long text)",
    badgeOver: (len, limit) => `Over (${len}/${limit})`,
    badgeWarn: (rem) => `${rem} left`
  }
};

function getLocaleLang() {
  const raw = (typeof chrome !== "undefined" && chrome.i18n && chrome.i18n.getUILanguage)
    ? chrome.i18n.getUILanguage()
    : (navigator.language || "en");
  return raw.toLowerCase().startsWith("ja") ? "ja" : "en";
}

const lang = getLocaleLang();
const tText = I18N[lang];

const postTextEl = document.getElementById("postText");
const charCountEl = document.getElementById("charCount");
const charUnitEl = document.getElementById("charUnit");
const statusTextEl = document.getElementById("statusText");
const targetListEl = document.getElementById("targetList");
const sendBtn = document.getElementById("sendBtn");
const copyOnlyBtn = document.getElementById("copyOnlyBtn");
const optionsBtn = document.getElementById("optionsBtn");

let targets = [];
let currentPageUrl = "";
let lastStatusKey = "ready";

function applyStaticLabels() {
  document.documentElement.lang = lang;
  postTextEl.placeholder = tText.placeholder;
  charUnitEl.textContent = tText.charUnit;
  sendBtn.textContent = tText.sendBtn;
  copyOnlyBtn.textContent = tText.copyOnlyBtn;
  optionsBtn.textContent = tText.optionsBtn;
}

async function loadTargets() {
  const data = await chrome.storage.local.get({ targets: DEFAULT_TARGETS });
  targets = data.targets.length ? data.targets : DEFAULT_TARGETS;
}

async function fillActiveTabInfo() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab && tab.url && !tab.url.startsWith("chrome://") && !tab.url.startsWith("vivaldi://")) {
    currentPageUrl = tab.url;
    const title = tab.title || "";
    postTextEl.value = title ? `${title}\n${tab.url}` : tab.url;
  }
}

function getItemState(len, limit) {
  const safeLimit = Math.max(Number(limit) || 1, 1);
  const ratio = len / safeLimit;
  const remaining = safeLimit - len;

  if (len > safeLimit) {
    return { status: "over", color: "#ff5252", widthPct: 100, remaining };
  }
  if (ratio >= 0.9) {
    return { status: "warn", color: "#ffd43b", widthPct: Math.min(100, ratio * 100), remaining };
  }
  return { status: "ok", color: "#4da3ff", widthPct: Math.min(100, ratio * 100), remaining };
}

function renderTargets() {
  const len = [...postTextEl.value].length;
  targetListEl.innerHTML = "";

  let checkedOver = false;
  let checkedWarn = false;

  targets.forEach((t, idx) => {
    const limit = Number(t.limit) || 500;
    const state = getItemState(len, limit);

    if (t.checked && state.status === "over") checkedOver = true;
    if (t.checked && state.status === "warn") checkedWarn = true;

    const row = document.createElement("div");
    row.className = "target-item";
    if (state.status === "over") row.classList.add("is-over");
    if (state.status === "warn") row.classList.add("is-warn");

    const top = document.createElement("div");
    top.className = "target-top";

    const label = document.createElement("label");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = Boolean(t.checked);
    cb.addEventListener("change", async () => {
      targets[idx].checked = cb.checked;
      await chrome.storage.local.set({ targets });
      updateUI();
    });

    const nameSpan = document.createElement("span");
    nameSpan.textContent = t.name;

    label.appendChild(cb);
    label.appendChild(nameSpan);

    if (state.status === "over") {
      const badge = document.createElement("span");
      badge.className = "badge-over";
      badge.textContent = tText.badgeOver(len, limit);
      label.appendChild(badge);
    } else if (state.status === "warn") {
      const badge = document.createElement("span");
      badge.className = "badge-warn";
      badge.textContent = tText.badgeWarn(state.remaining);
      label.appendChild(badge);
    }

    const meta = document.createElement("span");
    meta.className = "target-meta";
    meta.textContent = `${len} / ${limit}`;

    top.appendChild(label);
    top.appendChild(meta);

    const gaugeWrap = document.createElement("div");
    gaugeWrap.className = "item-gauge-wrap";

    const gaugeBar = document.createElement("div");
    gaugeBar.className = "item-gauge-bar";
    gaugeBar.style.width = `${state.widthPct}%`;
    gaugeBar.style.backgroundColor = state.color;

    gaugeWrap.appendChild(gaugeBar);
    row.appendChild(top);
    row.appendChild(gaugeWrap);
    targetListEl.appendChild(row);
  });

  charCountEl.textContent = String(len);

  if (checkedOver) {
    lastStatusKey = "over";
    statusTextEl.textContent = tText.over;
    statusTextEl.style.color = "#ff6b6b";
  } else if (checkedWarn) {
    lastStatusKey = "warn";
    statusTextEl.textContent = tText.warn;
    statusTextEl.style.color = "#ffd43b";
  } else if (lastStatusKey === "over" || lastStatusKey === "warn" || lastStatusKey === "ready") {
    lastStatusKey = "ready";
    statusTextEl.textContent = tText.ready;
    statusTextEl.style.color = "#8ce99a";
  }
}

function updateUI() {
  renderTargets();
}

function extractShareUrlFromText(text) {
  if (currentPageUrl) return currentPageUrl;
  const match = text.match(/https?:\/\/[^\s]+/);
  return match ? match[0] : "";
}

function buildShareUrl(target, text) {
  const encodedText = encodeURIComponent(text);
  const base = (target.url || "").replace(/\/+$/, "");

  if (target.type === "x") {
    return `https://x.com/intent/post?text=${encodedText}`;
  }
  if (target.type === "bsky") {
    return `https://bsky.app/intent/compose?text=${encodedText}`;
  }
  if (target.type === "facebook") {
    const shareTargetUrl = extractShareUrlFromText(text);
    if (!shareTargetUrl) return "";
    return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareTargetUrl)}`;
  }
  if (target.type === "mastodon") {
    return `${base}/share?text=${encodedText}`;
  }
  return "";
}

async function copyText(text) {
  if (!text) return;
  await navigator.clipboard.writeText(text);
}

sendBtn.addEventListener("click", async () => {
  const text = postTextEl.value.trim();
  if (!text) return;

  await copyText(text);

  const selected = targets.filter(t => t.checked);
  let fallbackUsed = false;

  for (const t of selected) {
    if (t.type === "clipboard") {
      if (t.url) {
        chrome.tabs.create({ url: t.url, active: false });
      }
      continue;
    }

    const shareUrl = buildShareUrl(t, text);
    if (!shareUrl) continue;

    if (t.type !== "facebook" && shareUrl.length > MAX_SAFE_URL_LENGTH) {
      fallbackUsed = true;
      const base = t.url.replace(/\/+$/, "");
      chrome.tabs.create({ url: base, active: false });
    } else {
      chrome.tabs.create({ url: shareUrl, active: false });
    }
  }

  if (fallbackUsed) {
    lastStatusKey = "fallbackSent";
    statusTextEl.textContent = tText.fallbackSent;
    statusTextEl.style.color = "#ffd43b";
  } else {
    lastStatusKey = "sent";
    statusTextEl.textContent = tText.sent;
    statusTextEl.style.color = "#8ce99a";
  }
});

copyOnlyBtn.addEventListener("click", async () => {
  const text = postTextEl.value.trim();
  if (!text) return;
  await copyText(text);
  lastStatusKey = "copied";
  statusTextEl.textContent = tText.copied;
  statusTextEl.style.color = "#8ce99a";
});

optionsBtn.addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
});

postTextEl.addEventListener("input", updateUI);

(async () => {
  applyStaticLabels();
  await loadTargets();
  await fillActiveTabInfo();
  updateUI();
})();