// app.js — Passforge Password Generator

(() => {
  /* ─── Character sets ─────────────────────────────────────────── */
  const CHARS = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers:   "0123456789",
    symbols:   "!@#$%^&*()_+-=[]{}|;:,.<>?",
  };

  const AMBIGUOUS = /[0O1lI]/g;

  /* ─── State ──────────────────────────────────────────────────── */
  let currentPassword = "";
  let history = [];
  let historyVisible = false;

  /* ─── DOM ────────────────────────────────────────────────────── */
  const passwordText    = document.getElementById("password-text");
  const generateBtn     = document.getElementById("generate-btn");
  const copyBtn         = document.getElementById("copy-btn");
  const copyIcon        = document.getElementById("copy-icon");
  const checkIcon       = document.getElementById("check-icon");
  const lengthSlider    = document.getElementById("length-slider");
  const lengthValue     = document.getElementById("length-value");
  const strengthLabel   = document.getElementById("strength-label");
  const bars            = [1, 2, 3, 4].map(i => document.getElementById(`bar-${i}`));
  const historyBtn      = document.getElementById("history-btn");
  const historyPanel    = document.getElementById("history-panel");
  const historyList     = document.getElementById("history-list");
  const historyCount    = document.getElementById("history-count");
  const clearHistoryBtn = document.getElementById("clear-history-btn");

  const checkboxes = {
    uppercase:   document.getElementById("uppercase"),
    lowercase:   document.getElementById("lowercase"),
    numbers:     document.getElementById("numbers"),
    symbols:     document.getElementById("symbols"),
    noAmbiguous: document.getElementById("no-ambiguous"),
    noRepeat:    document.getElementById("no-repeat"),
  };

  /* ─── Generate ───────────────────────────────────────────────── */
  function buildCharset() {
    let pool = "";
    if (checkboxes.uppercase.checked)   pool += CHARS.uppercase;
    if (checkboxes.lowercase.checked)   pool += CHARS.lowercase;
    if (checkboxes.numbers.checked)     pool += CHARS.numbers;
    if (checkboxes.symbols.checked)     pool += CHARS.symbols;

    if (checkboxes.noAmbiguous.checked) pool = pool.replace(AMBIGUOUS, "");

    return pool;
  }

  function generatePassword() {
    const length = parseInt(lengthSlider.value, 10);
    let pool = buildCharset();

    if (!pool) {
      alert("Please enable at least one character type.");
      return;
    }

    if (checkboxes.noRepeat.checked && length > pool.length) {
      alert(`Max length with no-repeat and current settings is ${pool.length}.`);
      return;
    }

    let password = "";
    const poolArr = pool.split("");

    // Cryptographically random via Web Crypto
    const array = new Uint32Array(length);
    crypto.getRandomValues(array);

    for (let i = 0; i < length; i++) {
      if (checkboxes.noRepeat.checked) {
        const idx = array[i] % poolArr.length;
        password += poolArr[idx];
        poolArr.splice(idx, 1);
      } else {
        password += pool[array[i] % pool.length];
      }
    }

    return password;
  }

  /* ─── Strength ───────────────────────────────────────────────── */
  function calcStrength(pw) {
    if (!pw) return 0;
    let score = 0;
    if (pw.length >= 8)  score++;
    if (pw.length >= 16) score++;
    if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return Math.min(4, Math.ceil(score / 1.25));
  }

  const STRENGTH_LABELS = ["", "Weak", "Fair", "Good", "Strong"];
  const STRENGTH_CLASSES = ["", "active-weak", "active-fair", "active-good", "active-strong"];

  function updateStrength(pw) {
    const level = calcStrength(pw);
    bars.forEach((bar, i) => {
      bar.className = "bar";
      if (i < level) bar.classList.add(STRENGTH_CLASSES[level]);
    });
    strengthLabel.textContent = pw ? STRENGTH_LABELS[level] : "—";
  }

  /* ─── Render password ────────────────────────────────────────── */
  function render(pw) {
    currentPassword = pw;
    passwordText.textContent = pw;
    passwordText.classList.remove("placeholder");
    updateStrength(pw);
  }

  /* ─── History ────────────────────────────────────────────────── */
  function addToHistory(pw) {
    history.unshift(pw);
    if (history.length > 10) history.pop();
    historyCount.textContent = history.length;
    if (historyVisible) renderHistory();
  }

  function renderHistory() {
    historyList.innerHTML = "";
    history.forEach((pw) => {
      const li = document.createElement("li");
      li.className = "history-item";

      const span = document.createElement("span");
      span.className = "history-pw";
      span.textContent = pw;

      const btn = document.createElement("button");
      btn.className = "history-copy";
      btn.textContent = "copy";
      btn.addEventListener("click", () => copyText(pw));

      li.append(span, btn);
      historyList.appendChild(li);
    });
  }

  /* ─── Copy ───────────────────────────────────────────────────── */
  let copyTimeout;

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      el.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
  }

  function flashCopied() {
    copyIcon.classList.add("hidden");
    checkIcon.classList.remove("hidden");
    copyBtn.classList.add("copied");
    clearTimeout(copyTimeout);
    copyTimeout = setTimeout(() => {
      copyIcon.classList.remove("hidden");
      checkIcon.classList.add("hidden");
      copyBtn.classList.remove("copied");
    }, 1800);
  }

  /* ─── Events ─────────────────────────────────────────────────── */
  generateBtn.addEventListener("click", () => {
    const pw = generatePassword();
    if (pw) {
      render(pw);
      addToHistory(pw);
    }
  });

  copyBtn.addEventListener("click", async () => {
    if (!currentPassword) return;
    await copyText(currentPassword);
    flashCopied();
  });

  lengthSlider.addEventListener("input", () => {
    lengthValue.textContent = lengthSlider.value;
  });

  historyBtn.addEventListener("click", () => {
    historyVisible = !historyVisible;
    historyPanel.classList.toggle("hidden", !historyVisible);
    historyBtn.style.borderColor = historyVisible ? "var(--ink)" : "";
    if (historyVisible) renderHistory();
  });

  clearHistoryBtn.addEventListener("click", () => {
    history = [];
    historyCount.textContent = "0";
    renderHistory();
  });

  // Keyboard: G to generate, C to copy
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT") return;
    if (e.key === "g" || e.key === "G") generateBtn.click();
    if ((e.key === "c" || e.key === "C") && currentPassword) {
      copyText(currentPassword).then(flashCopied);
    }
  });

  /* ─── Init ───────────────────────────────────────────────────── */
  passwordText.classList.add("placeholder");
  lengthValue.textContent = lengthSlider.value;
})();
