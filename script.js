(function () {
  const EMAIL = "evansmourice2018@gmail.com";
  const FOUNDATION_NAME = "Kina Disabled Kisumu Foundation";

  // Accessible display toggles (saved in localStorage when available)
  const root = document.documentElement;
  const textSizeBtn = document.getElementById("text-size-btn");
  const contrastBtn = document.getElementById("contrast-btn");

  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage restrictions
    }
  }

  function applyToggle(className, button, enabled) {
    root.classList.toggle(className, enabled);
    if (button) {
      button.setAttribute("aria-pressed", String(enabled));
    }
  }

  if (textSizeBtn) {
    const savedLarge = safeGet("kdkf_large_text") === "true";
    applyToggle("large-text", textSizeBtn, savedLarge);
    textSizeBtn.addEventListener("click", () => {
      const next = !root.classList.contains("large-text");
      applyToggle("large-text", textSizeBtn, next);
      safeSet("kdkf_large_text", String(next));
    });
  }

  if (contrastBtn) {
    const savedContrast = safeGet("kdkf_high_contrast") === "true";
    applyToggle("high-contrast", contrastBtn, savedContrast);
    contrastBtn.addEventListener("click", () => {
      const next = !root.classList.contains("high-contrast");
      applyToggle("high-contrast", contrastBtn, next);
      safeSet("kdkf_high_contrast", String(next));
    });
  }

  // Mobile navigation toggle
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      siteNav.classList.toggle("is-open", !expanded);
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        siteNav.classList.remove("is-open");
      });
    });
  }

  // Clipboard helper
  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "absolute";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }

  // Copy email button
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailStatus = document.getElementById("copy-email-status");
  if (copyEmailBtn && copyEmailStatus) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await copyText(EMAIL);
        copyEmailStatus.textContent = "Copied " + EMAIL + " to your clipboard.";
      } catch {
        copyEmailStatus.textContent = "Email address: " + EMAIL;
      }
    });
  }

  // Message composer (static mailto + copy fallback for GitHub Pages)
  const composer = document.getElementById("message-composer");
  const topicInput = document.getElementById("inquiry-topic");
  const nameInput = document.getElementById("sender-name");
  const messageInput = document.getElementById("sender-message");
  const copyMessageBtn = document.getElementById("copy-message-btn");
  const composerStatus = document.getElementById("composer-status");

  function buildMessagePayload() {
    const topic = topicInput ? topicInput.value.trim() : "General Inquiry";
    const name = nameInput ? nameInput.value.trim() : "";
    const message = messageInput ? messageInput.value.trim() : "";

    const subject = topic + " — " + FOUNDATION_NAME;
    const lines = [
      "Hello Evas Mourice Otieno,",
      "",
      message || "I would like to connect regarding " + topic.toLowerCase() + ".",
      ""
    ];
    if (name) {
      lines.push("Best regards,", name);
    }
    return {
      subject,
      body: lines.join("\n")
    };
  }

  if (composer) {
    composer.addEventListener("submit", (event) => {
      event.preventDefault();
      const { subject, body } = buildMessagePayload();
      const mailto =
        "mailto:" +
        EMAIL +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
      window.location.href = mailto;
      if (composerStatus) {
        composerStatus.textContent =
          "Opening your email app addressed to " + EMAIL + ".";
      }
    });
  }

  if (copyMessageBtn && composerStatus) {
    copyMessageBtn.addEventListener("click", async () => {
      const { subject, body } = buildMessagePayload();
      const fullText = "To: " + EMAIL + "\nSubject: " + subject + "\n\n" + body;
      try {
        await copyText(fullText);
        composerStatus.textContent =
          "Message copied. Paste it into your email app addressed to " + EMAIL + ".";
      } catch {
        composerStatus.textContent =
          "Could not copy automatically. Please email " + EMAIL + " directly.";
      }
    });
  }

  // Keep footer year current
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
