(function () {
  "use strict";

  function formatSize(bytes) {
    if (!bytes || bytes <= 0) return null;
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("visible");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(function () {
      toast.classList.remove("visible");
    }, 2400);
  }

  // Highlight recommended platform based on user agent
  function highlightPlatform() {
    const ua = navigator.userAgent || "";
    const androidCard = document.getElementById("android-card");
    const windowsCard = document.getElementById("windows-card");
    if (/Android/i.test(ua) && androidCard) {
      androidCard.classList.add("recommended");
    } else if (/Windows/i.test(ua) && windowsCard) {
      windowsCard.classList.add("recommended");
    }
  }

  // Install guide tabs
  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      const targetId = tab.getAttribute("data-tab");
      document.querySelectorAll(".tab").forEach(function (t) {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll(".tab-panel").forEach(function (panel) {
        panel.classList.toggle("active", panel.id === targetId);
      });
    });
  });

  // Copy SHA-256 buttons
  document.querySelectorAll("[data-copy-target]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const id = btn.getAttribute("data-copy-target");
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      const text = el.textContent.trim();
      if (!navigator.clipboard) {
        showToast("Select and copy the checksum manually.");
        return;
      }
      navigator.clipboard.writeText(text).then(function () {
        showToast("Checksum copied to clipboard.");
      }).catch(function () {
        showToast("Could not copy automatically.");
      });
    });
  });

  // Populate page dynamically from update-manifest.json
  function applyManifest(m) {
    const version = "v" + m.latestVersion;
    const setText = function (id, value) {
      const el = document.getElementById(id);
      if (el && value) el.textContent = value;
    };

    setText("hero-version", version);
    setText("hero-date", m.releaseDate);
    setText("notes-version", version);
    setText("notes-date", m.releaseDate);
    setText("release-notes-body", m.releaseNotes);
    setText("android-version", version);
    setText("windows-version", version);
    setText("chk-android-ver", version);
    setText("chk-windows-ver", version);

    const PERMANENT_ANDROID_URL = "https://takshbarot0001-you.github.io/SonicFlow-Downloads/releases/SonicFlow-latest.apk";
    const PERMANENT_WINDOWS_URL = "https://github.com/takshbarot0001-you/SonicFlow-Downloads/releases/latest/download/SonicFlow-latest.exe";

    const androidBtn = document.getElementById("android-download-btn");
    const androidSize = formatSize(m.androidSizeBytes);
    if (m.androidDownloadUrl && m.androidDownloadUrl.startsWith("https://")) {
      androidBtn.href = PERMANENT_ANDROID_URL;
      androidBtn.setAttribute("download", "SonicFlow.apk");
      androidBtn.textContent = "Download Latest Android APK";
      androidBtn.classList.remove("disabled");
      androidBtn.removeAttribute("aria-disabled");
      setText("android-size", androidSize || "Available");
      setText("android-status-note", "Always downloads the newest signed release APK. Future versions deliver automatically inside SonicFlow.");
    } else {
      setText("android-size", "Pending signed release");
    }

    const windowsBtn = document.getElementById("windows-download-btn");
    const windowsSize = formatSize(m.windowsSizeBytes);
    if (m.windowsDownloadUrl && m.windowsDownloadUrl.startsWith("https://")) {
      windowsBtn.href = PERMANENT_WINDOWS_URL;
      windowsBtn.textContent = "Download Latest Windows Installer";
      windowsBtn.classList.remove("disabled");
      windowsBtn.removeAttribute("aria-disabled");
      setText("windows-size", windowsSize || "Available");
    }

    if (m.androidSha256) setText("android-sha256", m.androidSha256.toLowerCase());
    if (m.windowsSha256) setText("windows-sha256", m.windowsSha256.toLowerCase());

    const prevContainer = document.getElementById("previous-releases-container");
    if (prevContainer && Array.isArray(m.previousReleases) && m.previousReleases.length > 0) {
      prevContainer.innerHTML = "";
      m.previousReleases.forEach(function (rel) {
        const row = document.createElement("div");
        row.className = "checksum-row";
        const info = document.createElement("div");
        const title = document.createElement("div");
        title.className = "checksum-label";
        title.textContent = "SonicFlow v" + rel.version + " (" + rel.releaseDate + ")";
        const notes = document.createElement("p");
        notes.className = "fine-print";
        notes.textContent = rel.notes || "";
        info.appendChild(title);
        info.appendChild(notes);
        row.appendChild(info);
        prevContainer.appendChild(row);
      });
    }
  }

  highlightPlatform();

  fetch("./update-manifest.json", { cache: "no-store" })
    .then(function (resp) {
      if (!resp.ok) throw new Error("Manifest HTTP " + resp.status);
      return resp.json();
    })
    .then(applyManifest)
    .catch(function () {
      // Static HTML defaults remain visible if opened via file:// or offline.
    });
})();
