const DEFAULT_TARGETS = [
  { id: "x", name: "X (Twitter)", type: "x", url: "https://x.com", limit: 140, locked: true, checked: true },
  { id: "bsky", name: "Bluesky", type: "bsky", url: "https://bsky.app", limit: 300, locked: true, checked: true },
  { id: "facebook", name: "Facebook (URL共有)", type: "facebook", url: "https://www.facebook.com", limit: 5000, locked: true, checked: false }
];

const I18N = {
  ja: {
    pageTitle: "SNS共有 送信先設定",
    headingTitle: "送信先・文字数リミット設定",
    headingDesc: "標準SNSのほか、Mastodon / Fediverse の主要サーバーや任意のインスタンスを追加できます。",
    presetLabel: "サーバー追加：",
    addBtn: "＋ リストに追加",
    thName: "表示名",
    thType: "種別",
    thUrl: "ベースURL",
    thLimit: "文字数上限",
    thAction: "操作",
    saveBtn: "設定を保存",
    resetBtn: "初期状態に戻す",
    lockedText: "固定",
    deleteBtn: "削除",
    savedMsg: "保存しました",
    resetMsg: "初期状態に戻しました",
    types: {
      mastodon: "Mastodon/Fediverse",
      clipboard: "コピーのみ（Discord等）",
      x: "X",
      bsky: "Bluesky",
      facebook: "Facebook"
    },
    presets: [
      { key: "mastodon.social", label: "mastodon.social (500文字)", name: "Mastodon (mastodon.social)", type: "mastodon", url: "https://mastodon.social", limit: 500 },
      { key: "mstdn.jp", label: "mstdn.jp (500文字)", name: "mstdn.jp", type: "mastodon", url: "https://mstdn.jp", limit: 500 },
      { key: "fedibird.com", label: "Fedibird / fedibird.com (500文字)", name: "Fedibird", type: "mastodon", url: "https://fedibird.com", limit: 500 },
      { key: "pawoo.net", label: "Pawoo / pawoo.net (500文字)", name: "Pawoo", type: "mastodon", url: "https://pawoo.net", limit: 500 },
      { key: "social.vivaldi.net", label: "Vivaldi Social / social.vivaldi.net (1337文字)", name: "Vivaldi Social", type: "mastodon", url: "https://social.vivaldi.net", limit: 1337 },
      { key: "misskey.io", label: "Misskey.io (3000文字)", name: "Misskey.io", type: "mastodon", url: "https://misskey.io", limit: 3000 },
      { key: "custom", label: "その他（URL・文字数を自由入力）", name: "カスタムサーバー", type: "mastodon", url: "https://", limit: 500 }
    ]
  },
  en: {
    pageTitle: "SNS Share Target Settings",
    headingTitle: "Share Targets & Character Limits",
    headingDesc: "Add major Mastodon / Fediverse servers or custom instances alongside default platforms.",
    presetLabel: "Add server:",
    addBtn: "+ Add to List",
    thName: "Label",
    thType: "Type",
    thUrl: "Base URL",
    thLimit: "Limit",
    thAction: "Action",
    saveBtn: "Save Settings",
    resetBtn: "Reset to Default",
    lockedText: "Fixed",
    deleteBtn: "Delete",
    savedMsg: "Settings saved",
    resetMsg: "Reset to default settings",
    types: {
      mastodon: "Mastodon/Fediverse",
      clipboard: "Copy Only (Discord, etc.)",
      x: "X",
      bsky: "Bluesky",
      facebook: "Facebook"
    },
    presets: [
      { key: "mastodon.social", label: "mastodon.social (500 chars)", name: "Mastodon (mastodon.social)", type: "mastodon", url: "https://mastodon.social", limit: 500 },
      { key: "mstdn.jp", label: "mstdn.jp (500 chars)", name: "mstdn.jp", type: "mastodon", url: "https://mstdn.jp", limit: 500 },
      { key: "fedibird.com", label: "Fedibird / fedibird.com (500 chars)", name: "Fedibird", type: "mastodon", url: "https://fedibird.com", limit: 500 },
      { key: "pawoo.net", label: "Pawoo / pawoo.net (500 chars)", name: "Pawoo", type: "mastodon", url: "https://pawoo.net", limit: 500 },
      { key: "social.vivaldi.net", label: "Vivaldi Social / social.vivaldi.net (1337 chars)", name: "Vivaldi Social", type: "mastodon", url: "https://social.vivaldi.net", limit: 1337 },
      { key: "misskey.io", label: "Misskey.io (3000 chars)", name: "Misskey.io", type: "mastodon", url: "https://misskey.io", limit: 3000 },
      { key: "custom", label: "Custom (enter URL & limit manually)", name: "Custom Server", type: "mastodon", url: "https://", limit: 500 }
    ]
  }
};

function getLocaleLang() {
  const raw = (typeof chrome !== "undefined" && chrome.i18n && chrome.i18n.getUILanguage)
    ? chrome.i18n.getUILanguage()
    : (navigator.language || "en");
  return raw.toLowerCase().startsWith("ja") ? "ja" : "en";
}

const lang = getLocaleLang();
const tOpt = I18N[lang];

const tbody = document.getElementById("tbody");
const presetSelect = document.getElementById("presetSelect");
const addBtn = document.getElementById("addBtn");
const saveBtn = document.getElementById("saveBtn");
const resetBtn = document.getElementById("resetBtn");
const msgEl = document.getElementById("msg");

let rows = [];

function applyStaticLabels() {
  document.documentElement.lang = lang;
  document.title = tOpt.pageTitle;
  document.getElementById("headingTitle").textContent = tOpt.headingTitle;
  document.getElementById("headingDesc").textContent = tOpt.headingDesc;
  document.getElementById("presetLabel").textContent = tOpt.presetLabel;
  addBtn.textContent = tOpt.addBtn;
  document.getElementById("thName").textContent = tOpt.thName;
  document.getElementById("thType").textContent = tOpt.thType;
  document.getElementById("thUrl").textContent = tOpt.thUrl;
  document.getElementById("thLimit").textContent = tOpt.thLimit;
  document.getElementById("thAction").textContent = tOpt.thAction;
  saveBtn.textContent = tOpt.saveBtn;
  resetBtn.textContent = tOpt.resetBtn;

  const prevValue = presetSelect.value;
  presetSelect.innerHTML = "";
  for (const p of tOpt.presets) {
    const opt = document.createElement("option");
    opt.value = p.key;
    opt.textContent = p.label;
    presetSelect.appendChild(opt);
  }
  if (prevValue && tOpt.presets.some(p => p.key === prevValue)) {
    presetSelect.value = prevValue;
  }
}

async function init() {
  applyStaticLabels();
  const data = await chrome.storage.local.get({ targets: DEFAULT_TARGETS });
  rows = data.targets.length ? data.targets : structuredClone(DEFAULT_TARGETS);
  render();
}

function render() {
  tbody.innerHTML = "";
  rows.forEach((item, i) => {
    const tr = document.createElement("tr");

    // 表示名
    const tdName = document.createElement("td");
    const nameInput = document.createElement("input");
    nameInput.value = item.name;
    nameInput.addEventListener("input", e => rows[i].name = e.target.value);
    tdName.appendChild(nameInput);

    // 種別
    const tdType = document.createElement("td");
    const typeSelect = document.createElement("select");
    typeSelect.disabled = Boolean(item.locked);
    for (const [val, label] of Object.entries(tOpt.types)) {
      const opt = document.createElement("option");
      opt.value = val;
      opt.textContent = label;
      if (item.type === val) opt.selected = true;
      typeSelect.appendChild(opt);
    }
    typeSelect.addEventListener("change", e => rows[i].type = e.target.value);
    tdType.appendChild(typeSelect);

    // URL
    const tdUrl = document.createElement("td");
    const urlInput = document.createElement("input");
    urlInput.value = item.url;
    urlInput.disabled = Boolean(item.locked);
    urlInput.addEventListener("input", e => rows[i].url = e.target.value.trim());
    tdUrl.appendChild(urlInput);

    // 文字数上限
    const tdLimit = document.createElement("td");
    const limitInput = document.createElement("input");
    limitInput.type = "number";
    limitInput.min = "1";
    limitInput.value = item.limit;
    limitInput.disabled = Boolean(item.locked);
    limitInput.addEventListener("input", e => rows[i].limit = Number(e.target.value) || 500);
    tdLimit.appendChild(limitInput);

    // 削除
    const tdDel = document.createElement("td");
    if (!item.locked) {
      const delBtn = document.createElement("button");
      delBtn.className = "danger";
      delBtn.textContent = tOpt.deleteBtn;
      delBtn.addEventListener("click", () => {
        rows.splice(i, 1);
        render();
      });
      tdDel.appendChild(delBtn);
    } else {
      tdDel.textContent = tOpt.lockedText;
    }

    tr.append(tdName, tdType, tdUrl, tdLimit, tdDel);
    tbody.appendChild(tr);
  });
}

addBtn.addEventListener("click", () => {
  const key = presetSelect.value;
  const preset = tOpt.presets.find(p => p.key === key) || tOpt.presets[tOpt.presets.length - 1];
  rows.push({
    id: `custom_${Date.now()}`,
    name: preset.name,
    type: preset.type,
    url: preset.url,
    limit: preset.limit,
    locked: false,
    checked: true
  });
  render();
});

saveBtn.addEventListener("click", async () => {
  await chrome.storage.local.set({ targets: rows });
  msgEl.textContent = tOpt.savedMsg;
  setTimeout(() => { msgEl.textContent = ""; }, 2000);
});

resetBtn.addEventListener("click", async () => {
  rows = structuredClone(DEFAULT_TARGETS);
  await chrome.storage.local.set({ targets: rows });
  render();
  msgEl.textContent = tOpt.resetMsg;
  setTimeout(() => { msgEl.textContent = ""; }, 2000);
});

init();