/**
 * JARVIS mobile — the PWA front end.
 *
 * Talks to mobile_server.py over NDJSON streaming so the reply appears as it
 * is written. Voice input uses the browser's own speech recognition, so the
 * phone does the transcribing and the server never sees raw audio.
 */

const $ = (id) => document.getElementById(id);

const pairScreen = $("pair");
const appScreen = $("app");
const pairHint = $("pair-hint");
const pairScanBtn = $("pair-scan-btn");
const tokenInput = $("token-input");
const pairBtn = $("pair-btn");
const pairError = $("pair-error");
const pairProgress = $("pair-progress");
const pairPhoneBtn = $("pair-phone-btn");
const pairQrOverlay = $("pair-qr-overlay");
const pairQrImage = $("pair-qr-image");
const pairQrStatus = $("pair-qr-status");
const pairQrClose = $("pair-qr-close");
const pairQrRefresh = $("pair-qr-refresh");
const log = $("log");
const input = $("input");
const sendBtn = $("send-btn");
const micBtn = $("mic-btn");
const resetBtn = $("reset-btn");
const statusDot = $("status-dot");
const appName = $("app-name");
const confirmSheet = $("confirm");
const confirmEffect = $("confirm-effect");
const confirmDetail = $("confirm-detail");
const confirmYes = $("confirm-yes");
const confirmNo = $("confirm-no");
const boardBtn = $("board-btn");
const boardPanel = $("board");
const boardGrid = $("board-grid");
const boardEmpty = $("board-empty");
const boardCount = $("board-count");
const boardView = boardPanel;
const galaxyPane = $("galaxy-pane");
const galaxyView = $("galaxy-view");
const desktopMode = new URLSearchParams(location.search).get("desktop") === "1";
const androidMode = new URLSearchParams(location.search).get("android") === "1";
const desktopToken = new URLSearchParams(location.hash.slice(1)).get("token");
const pairingCode = new URLSearchParams(location.hash.slice(1)).get("pair-code");

if ((desktopMode && desktopToken) || pairingCode) {
  history.replaceState(null, "", `${location.pathname}${location.search}`);
}

if (androidMode) {
  pairHint.textContent = "Open the camera, scan the desktop QR code, then tap Open JARVIS.";
  pairScanBtn.hidden = false;
  tokenInput.hidden = true;
  pairBtn.hidden = true;
}

let token = desktopMode ? "" : localStorage.getItem("jarvis-token") || "";
let busy = false;
let currentBubble = null;
let confirmTimer = null;
let spokenReply = "";
let companionBusy = false;

function setCompanionWorking(working) {
  companionBusy = working;
  if (!desktopMode || !window.pywebview?.api) return;
  window.pywebview.api.set_working(working).catch((error) => {
    console.error("Could not update the JARVIS companion window:", error);
  });
}

window.addEventListener("pywebviewready", () => {
  setCompanionWorking(companionBusy);
});

// -- pairing ----------------------------------------------------------------

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("JARVIS did not respond. Keep the desktop app open and try again.");
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

async function connect(candidate) {
  pairError.textContent = "";
  try {
    const res = await fetchWithTimeout("/api/state", {
      headers: { "X-Jarvis-Token": candidate },
    });
    if (!res.ok) {
      throw new Error(androidMode
        ? "JARVIS rejected this pairing. Scan a new QR code."
        : "That token did not work. Check the terminal.");
    }
    const state = await res.json();
    token = candidate;
    if (!desktopMode) localStorage.setItem("jarvis-token", token);
    appName.textContent = state.name || "JARVIS";
    pairScreen.hidden = true;
    appScreen.hidden = false;
    const desktopWide = window.matchMedia("(min-width: 1100px)").matches;
    if (window.matchMedia("(min-width: 900px)").matches) {
      boardPanel.hidden = false;
      boardBtn.hidden = true;
    }
    galaxyPane.hidden = !desktopWide;
    statusDot.className = "bar__dot live";
    await loadHistory();
    await refreshBoard({ showIfCards: true });
    pollState();
    setInterval(pollState, 2000);
    return true;
  } catch (error) {
    if (!desktopMode) {
      pairError.textContent = androidMode
        ? error.message
        : "That token did not work. Check the terminal.";
    }
    return false;
  }
}

pairBtn.addEventListener("click", () => connect(tokenInput.value.trim()));
pairScanBtn.addEventListener("click", () => {
  location.href = "jarvis-camera://scan";
});
tokenInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") connect(tokenInput.value.trim());
});

async function showPairingQr() {
  pairQrOverlay.hidden = false;
  pairQrImage.hidden = true;
  pairQrStatus.textContent = "Creating a one-time pairing code…";
  try {
    const res = await fetch("/api/pairing/start", {
      method: "POST",
      headers: { "X-Jarvis-Token": token },
    });
    const data = await res.json();
    if (res.status === 404) {
      throw new Error("Restart the JARVIS server to enable QR pairing.");
    }
    if (!res.ok) throw new Error(data.error || "Could not create a pairing code.");
    pairQrImage.src = data.qr_data_url;
    pairQrImage.hidden = false;
    pairQrStatus.textContent = "This code expires in five minutes and works once.";
  } catch (error) {
    pairQrStatus.textContent = error.message || "Could not create a pairing code.";
  }
}

pairPhoneBtn.hidden = !desktopMode;
pairPhoneBtn.addEventListener("click", showPairingQr);
pairQrRefresh.addEventListener("click", showPairingQr);
pairQrClose.addEventListener("click", () => {
  pairQrOverlay.hidden = true;
});

// -- rendering --------------------------------------------------------------

function addMessage(role, text) {
  const el = document.createElement("div");
  el.className = `msg msg--${role}`;
  el.textContent = text;
  log.appendChild(el);
  log.scrollTop = log.scrollHeight;
  return el;
}

function addTool(name, ok, gated) {
  const el = document.createElement("div");
  el.className = "tool" + (ok ? "" : " tool--fail");
  el.textContent = gated ? `· ${name} → needs approval` : `· ${name} → ${ok ? "ok" : "failed"}`;
  log.appendChild(el);
  log.scrollTop = log.scrollHeight;
}

function addError(text) {
  addMessage("error", text);
}

async function loadHistory() {
  try {
    const res = await fetch("/api/history", {
      headers: { "X-Jarvis-Token": token },
    });
    if (!res.ok) return;
    const data = await res.json();
    log.innerHTML = "";
    for (const m of data.messages) {
      addMessage(m.role === "user" ? "you" : "jarvis", m.content);
    }
  } catch {
    /* first run, nothing to load */
  }
}

// -- sending ----------------------------------------------------------------

async function send(text) {
  text = (text || "").trim();
  if (!text || busy) return;

  busy = true;
  statusDot.className = "bar__dot busy";
  setCompanionWorking(true);
  spokenReply = "";
  addMessage("you", text);
  input.value = "";
  input.style.height = "auto";

  currentBubble = addMessage("jarvis", "");
  currentBubble.classList.add("cursor");

  try {
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Jarvis-Token": token },
      body: JSON.stringify({ text }),
    });

    if (res.status === 401) {
      addError("Session expired — reconnect.");
      if (!desktopMode) localStorage.removeItem("jarvis-token");
      location.reload();
      return;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      let nl;
      while ((nl = buffer.indexOf("\n")) >= 0) {
        const line = buffer.slice(0, nl).trim();
        buffer = buffer.slice(nl + 1);
        if (!line) continue;
        let obj;
        try {
          obj = JSON.parse(line);
        } catch {
          continue;
        }
        handleEvent(obj);
      }
    }
  } catch (err) {
    if (currentBubble && !currentBubble.textContent) currentBubble.remove();
    addError("Connection lost. Is the server still running?");
  } finally {
    if (currentBubble) currentBubble.classList.remove("cursor");
    currentBubble = null;
    busy = false;
    statusDot.className = "bar__dot live";
    setCompanionWorking(false);
  }
}

function handleEvent(obj) {
  if (obj.type === "text") {
    spokenReply += obj.text;
    if (currentBubble) {
      currentBubble.textContent += obj.text;
      log.scrollTop = log.scrollHeight;
    }
  } else if (obj.type === "tool") {
    if (currentBubble && !currentBubble.textContent) {
      currentBubble.remove();
      currentBubble = addMessage("jarvis", "");
      currentBubble.classList.add("cursor");
    }
    addTool(obj.name, obj.ok, obj.gated);
  } else if (obj.type === "error") {
    if (currentBubble && !currentBubble.textContent) currentBubble.remove();
    addError(obj.error);
  } else if (obj.type === "done") {
    if (currentBubble && !currentBubble.textContent) currentBubble.remove();
    // Speak the finished reply, once — not per streamed chunk.
    if (spokenReply && voiceReplies) speak(spokenReply);
    spokenReply = "";
    refreshBoard({ showIfCards: true });
  }
}

sendBtn.addEventListener("click", () => send(input.value));
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    send(input.value);
  }
});
input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = Math.min(input.scrollHeight, 120) + "px";
});

resetBtn.addEventListener("click", async () => {
  await fetch("/api/reset", {
    method: "POST",
    headers: { "X-Jarvis-Token": token },
  });
  log.innerHTML = "";
  await refreshBoard();
});

// -- board ------------------------------------------------------------------

function esc(value) {
  const el = document.createElement("span");
  el.textContent = String(value ?? "");
  return el.innerHTML;
}

function renderBlock(block) {
  let body = "";
  if (block.type === "value") {
    body = `
      ${block.label ? `<div class="board-card__muted">${esc(block.label)}</div>` : ""}
      ${block.value ? `<div class="board-card__value">${esc(block.value)}</div>` : ""}
      ${block.delta ? `<div class="board-card__muted">${esc(block.delta)}</div>` : ""}
      ${block.hint ? `<div class="board-card__muted">${esc(block.hint)}</div>` : ""}`;
  } else if (block.type === "chart") {
    const values = (block.series || []).map((point) => Number(point.value) || 0);
    const max = Math.max(1, ...values);
    body = `<div class="board-card__series">${(block.series || []).map((point, i) =>
      `<div><div class="board-card__muted">${esc(point.label)}</div><div class="board-card__bar"><span style="width:${Math.max(3, (values[i] / max) * 100)}%"></span></div></div>`
    ).join("")}</div>`;
  } else if (block.type === "meter") {
    const raw = Number.parseFloat(String(block.value).replace(/[^\d.-]/g, ""));
    const percent = Number.isFinite(raw) ? Math.max(0, Math.min(100, raw)) : 0;
    body = `
      ${block.label ? `<div class="board-card__muted">${esc(block.label)}</div>` : ""}
      <div class="board-card__meter"><span style="width:${percent}%"></span></div>
      <div class="board-card__muted">${esc(block.value || "")} ${esc(block.hint || "")}</div>`;
  } else if (block.type === "person") {
    body = `
      ${block.label ? `<div class="board-card__value">${esc(block.label)}</div>` : ""}
      ${block.value ? `<div class="board-card__muted">${esc(block.value)}</div>` : ""}
      ${block.hint ? `<div class="board-card__muted">${esc(block.hint)}</div>` : ""}`;
  } else if (block.type === "quote") {
    body = `<div class="board-card__quote">${esc(block.value || "")}</div>
      ${block.hint ? `<div class="board-card__muted">${esc(block.hint)}</div>` : ""}`;
  } else if (block.type === "text") {
    body = `<div>${esc(block.hint || block.value || "No data")}</div>`;
  } else if (block.rows && block.rows.length) {
    body = block.rows.map((row) =>
      `<div class="board-card__row"><span>${esc(row.title || row.label || row.name || "")}</span><span>${esc(row.detail || row.value || row.meta || "")}</span></div>`
    ).join("");
  } else {
    body = `<div>${esc(block.hint || block.value || "No data")}</div>`;
  }
  if (block.blocks && block.blocks.length) {
    body += block.blocks.map((child) => renderBlock(child)).join("");
  }
  return body;
}

async function refreshBoard({ showIfCards = false } = {}) {
  if (!token) return;
  try {
    const res = await fetch("/api/board", {
      headers: { "X-Jarvis-Token": token },
    });
    if (!res.ok) return;
    const data = await res.json();
    const cards = data.widgets || [];
    boardCount.textContent = String(cards.length);
    boardCount.hidden = cards.length === 0;
    boardGrid.innerHTML = "";
    boardEmpty.hidden = cards.length !== 0;
    boardGrid.hidden = cards.length === 0;
    for (const card of cards) {
      const el = document.createElement("article");
      el.className = "board-card";
      const widget = card.widget || {};
      const block = (card.blocks && card.blocks[0]) || {};
      el.innerHTML = `
        <div class="board-card__title">${esc(block.title || widget.title || widget.type || "Widget")}</div>
        ${renderBlock(block)}`;
      if (block.meta && block.meta.source) {
        const source = document.createElement("div");
        source.className = "board-card__muted";
        source.textContent = block.meta.source +
          (block.meta.source_time ? ` · ${block.meta.source_time}` : "");
        el.appendChild(source);
      }
      const asks = widget.asks || block.asks || [];
      if (asks.length) {
        const askRow = document.createElement("div");
        askRow.className = "board-card__asks";
        for (const ask of asks) {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "board-card__ask";
          button.textContent = ask;
          button.addEventListener("click", () => tapAsk(card.id, ask));
          askRow.appendChild(button);
        }
        el.appendChild(askRow);
      }
      boardGrid.appendChild(el);
    }
    if (showIfCards && cards.length && window.matchMedia("(max-width: 899px)").matches) {
      showBoardOnMobile(true);
    }
  } catch {
    /* keep the last board if polling is temporarily unavailable */
  }
}

function showBoardOnMobile(show) {
  boardPanel.hidden = !show;
  log.hidden = show;
  boardBtn.setAttribute("aria-pressed", String(show));
  boardBtn.title = show ? "Return to conversation" : "Show board";
  boardBtn.firstChild.textContent = show ? "Chat " : "Board ";
}

window.addEventListener("resize", () => {
  const wideDesktop = window.matchMedia("(min-width: 1100px)").matches;
  if (appScreen.hidden) return;
  galaxyPane.hidden = !wideDesktop;
  if (window.matchMedia("(min-width: 900px)").matches) {
    boardPanel.hidden = false;
    boardBtn.hidden = true;
  } else {
    boardPanel.hidden = true;
    boardBtn.hidden = false;
  }
});

boardBtn.addEventListener("click", () => {
  const showingBoard = boardView.hidden;
  showBoardOnMobile(showingBoard);
  if (showingBoard) refreshBoard();
});

async function tapAsk(widgetId, ask) {
  if (busy) return;
  if (window.matchMedia("(max-width: 899px)").matches) {
    showBoardOnMobile(false);
  }
  busy = true;
  statusDot.className = "bar__dot busy";
  setCompanionWorking(true);
  addMessage("you", ask);
  const bubble = addMessage("jarvis", "");
  bubble.classList.add("cursor");
  try {
    const res = await fetch("/api/tap", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Jarvis-Token": token },
      body: JSON.stringify({ widget_id: widgetId, ask }),
    });
    if (!res.ok) {
      const data = await res.json();
      bubble.remove();
      addError(data.error || "That question is not available.");
      return;
    }
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let nl;
      while ((nl = buffer.indexOf("\n")) >= 0) {
        const line = buffer.slice(0, nl).trim();
        buffer = buffer.slice(nl + 1);
        if (!line) continue;
        const obj = JSON.parse(line);
        if (obj.type === "text") {
          bubble.textContent += obj.text;
          log.scrollTop = log.scrollHeight;
        } else if (obj.type === "error") {
          bubble.remove();
          addError(obj.error);
        } else if (obj.type === "done") {
          if (!bubble.textContent) bubble.remove();
          else bubble.classList.remove("cursor");
          await refreshBoard();
        }
      }
    }
  } catch {
    bubble.remove();
    addError("Connection lost. Is the server still running?");
  } finally {
    bubble.classList.remove("cursor");
    busy = false;
    statusDot.className = "bar__dot live";
    setCompanionWorking(false);
  }
}

// -- confirmations ----------------------------------------------------------

function showConfirm(req) {
  confirmEffect.textContent = req.effect;
  confirmDetail.textContent = req.detail;
  confirmSheet.hidden = false;
  confirmYes.dataset.id = req.id;
  confirmNo.dataset.id = req.id;
}

async function answerConfirm(id, approved) {
  confirmSheet.hidden = true;
  await fetch("/api/confirm", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Jarvis-Token": token },
    body: JSON.stringify({ id, approved }),
  });
}

confirmYes.addEventListener("click", () =>
  answerConfirm(confirmYes.dataset.id, true));
confirmNo.addEventListener("click", () =>
  answerConfirm(confirmNo.dataset.id, false));

async function pollState() {
  try {
    const res = await fetch("/api/state", {
      headers: { "X-Jarvis-Token": token },
    });
    if (!res.ok) return;
    const state = await res.json();
    if (state.pending && state.pending.length && confirmSheet.hidden) {
      showConfirm(state.pending[0]);
    }
    await refreshBoard();
  } catch {
    /* ignore */
  }
}

// -- voice: record -> server transcribes -> JARVIS answers -> speaks ---------
// MediaRecorder is used rather than the Web Speech API because:
//   * SpeechRecognition is Chrome-only and silently unsupported elsewhere;
//   * it sends audio to Google even when we are talking to our own server;
//   * it needs a secure origin on some builds, while MediaRecorder does not.
// Recording and sending the clip to JARVIS keeps one transcriber (the one in
// config.yaml) for terminal, desktop and phone alike.

let recorder = null;
let chunks = [];
let recording = false;
let voiceReplies = desktopMode || localStorage.getItem("jarvis-voice") !== "off";

const speakBtn = $("speak-btn"); // optional; the voice toggle covers the common case
const voiceBtn = $("voice-btn");

function updateVoiceBtn() {
  voiceBtn.textContent = voiceReplies ? "🔊" : "🔇";
  voiceBtn.setAttribute("aria-pressed", String(voiceReplies));
}

updateVoiceBtn();

voiceBtn.addEventListener("click", () => {
  voiceReplies = !voiceReplies;
  if (!desktopMode) localStorage.setItem("jarvis-voice", voiceReplies ? "on" : "off");
  updateVoiceBtn();
  if (!voiceReplies) stopSpeaking();
});

async function startRecording() {
  if (recording) return;
  if (!navigator.mediaDevices || !window.MediaRecorder) {
    addError("This browser cannot record audio.");
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    chunks = [];
    recorder = new MediaRecorder(stream);

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size) chunks.push(e.data);
    };

    recorder.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
      if (blob.size < 1200) return; // a tap, not speech
      await sendVoice(blob);
    };

    recorder.start();
    recording = true;
    micBtn.classList.add("recording");
    statusDot.className = "bar__dot busy";
  } catch {
    addError("Microphone permission was refused.");
  }
}

function stopRecording() {
  if (!recording || !recorder) return;
  recording = false;
  micBtn.classList.remove("recording");
  try {
    recorder.stop();
  } catch {
    /* already stopped */
  }
}

async function sendVoice(blob) {
  setCompanionWorking(true);
  const bubble = addMessage("you", "…");
  bubble.classList.add("cursor");
  try {
    const res = await fetch("/api/transcribe", {
      method: "POST",
      headers: {
        "Content-Type": blob.type || "audio/webm",
        "X-Jarvis-Token": token,
      },
      body: blob,
    });
    const data = await res.json();
    if (!res.ok) {
      bubble.remove();
      addError(data.error || "Could not transcribe that.");
      statusDot.className = "bar__dot live";
      return;
    }
    const text = (data.text || "").trim();
    if (!text) {
      bubble.remove();
      statusDot.className = "bar__dot live";
      return;
    }
    bubble.textContent = text;
    bubble.classList.remove("cursor");
    await send(text);
  } catch {
    bubble.remove();
    addError("Could not reach the transcriber.");
    statusDot.className = "bar__dot live";
  } finally {
    setCompanionWorking(false);
  }
}

// Hold the mic to talk.
["touchstart", "mousedown"].forEach((evt) =>
  micBtn.addEventListener(evt, (e) => {
    e.preventDefault();
    startRecording();
  }));

["touchend", "mouseup", "mouseleave"].forEach((evt) =>
  micBtn.addEventListener(evt, (e) => {
    e.preventDefault();
    stopRecording();
  }));

// -- spoken replies ----------------------------------------------------------

let audioEl = null;

async function speak(text) {
  if (!voiceReplies || !text.trim()) return;
  try {
    const res = await fetch("/api/speak", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Jarvis-Token": token },
      body: JSON.stringify({ text }),
    });
    if (!res.ok) return;
    const blob = await res.blob();
    if (audioEl) audioEl.pause();
    audioEl = new Audio(URL.createObjectURL(blob));
    // iOS refuses playback that is not tied to a user gesture; the mic tap
    // counts, so this normally plays. If it does not, the text is still there.
    await audioEl.play().catch(() => {});
  } catch {
    /* speech is a bonus, never a blocker */
  }
}

function stopSpeaking() {
  if (audioEl) {
    audioEl.pause();
    audioEl = null;
  }
}

if (speakBtn) {
  speakBtn.addEventListener("click", () => {
    const last = log.querySelector(".msg--jarvis:last-of-type");
    if (last) speak(last.textContent);
  });
}

// -- boot -------------------------------------------------------------------

if (desktopMode) {
  pairScreen.hidden = true;
  appScreen.hidden = false;
  Promise.resolve(desktopToken)
    .then((sessionToken) => {
      if (!sessionToken) throw new Error("desktop session missing");
      return connect(sessionToken);
    })
    .then((connected) => {
      if (!connected) throw new Error("desktop connection failed");
    })
    .catch(() => {
      log.innerHTML = "";
      addError("JARVIS could not create a local desktop session. Close and reopen the app.");
    });
} else if (pairingCode) {
  pairScreen.hidden = true;
  appScreen.hidden = true;
  pairProgress.hidden = false;
  fetchWithTimeout("/api/pairing/exchange", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code: pairingCode }),
  })
    .then(async (res) => {
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "QR code expired or already used.");
      return connect(data.token);
    })
    .then((connected) => {
      if (!connected) throw new Error(pairError.textContent || "Could not connect to JARVIS.");
      pairProgress.hidden = true;
    })
    .catch((error) => {
      pairProgress.hidden = true;
      pairScreen.hidden = false;
      pairError.textContent = error.message
        || "Pairing failed or expired. Keep JARVIS open and scan a new QR code.";
    });
} else if (token) {
  connect(token).then((ok) => {
    if (!ok) {
      pairScreen.hidden = false;
      appScreen.hidden = true;
    }
  });
} else {
  pairScreen.hidden = false;
}

// Register the service worker so the app is installable.
if ("serviceWorker" in navigator && !desktopMode) {
  navigator.serviceWorker.register("/sw.js").catch(() => {});
}
