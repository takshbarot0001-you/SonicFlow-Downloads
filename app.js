(function () {
  "use strict";

  const PERMANENT_ANDROID_URL =
    "https://takshbarot0001-you.github.io/SonicFlow-Downloads/releases/SonicFlow-latest.apk";
  const PERMANENT_WINDOWS_URL =
    "https://github.com/takshbarot0001-you/SonicFlow-Downloads/releases/latest/download/SonicFlow-latest.exe";
  const AUTO_REFRESH_INTERVAL_MS = 10 * 60 * 1000;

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

  function applyManifest(m) {
    const version = "v" + m.latestVersion;
    const setText = function (id, value) {
      const el = document.getElementById(id);
      if (el && value) el.textContent = value;
    };

    document.title = "SonicFlow " + version + " — Official Downloads";
    setText("hero-version", version);
    setText("hero-date", m.releaseDate);
    setText("notes-version", version);
    setText("notes-date", m.releaseDate);
    setText("release-notes-body", m.releaseNotes);
    setText("android-version", version);
    setText("windows-version", version);
    setText("chk-android-ver", version);
    setText("chk-windows-ver", version);

    const heroAndroid = document.getElementById("hero-android-cta");
    const heroWindows = document.getElementById("hero-windows-cta");
    if (heroAndroid) heroAndroid.href = PERMANENT_ANDROID_URL;
    if (heroWindows) heroWindows.href = PERMANENT_WINDOWS_URL;

    const androidBtn = document.getElementById("android-download-btn");
    const androidSize = formatSize(m.androidSizeBytes);
    if (androidBtn && m.androidDownloadUrl && m.androidDownloadUrl.startsWith("https://")) {
      androidBtn.href = PERMANENT_ANDROID_URL;
      androidBtn.setAttribute("download", "SonicFlow.apk");
      androidBtn.textContent = "Download Latest Android APK";
      androidBtn.classList.remove("disabled");
      androidBtn.removeAttribute("aria-disabled");
      setText("android-size", androidSize || "Available");
      setText(
        "android-status-note",
        "Always downloads the newest signed release APK. Future versions deliver automatically inside SonicFlow."
      );
    }

    const windowsBtn = document.getElementById("windows-download-btn");
    const windowsSize = formatSize(m.windowsSizeBytes);
    if (windowsBtn && m.windowsDownloadUrl && m.windowsDownloadUrl.startsWith("https://")) {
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

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    setText("live-sync-label", "• Live (" + hh + ":" + mm + ")");
  }

  function syncLatestRelease() {
    const cacheBuster = Math.floor(Date.now() / 60000);
    fetch("./update-manifest.json?t=" + cacheBuster, { cache: "no-store" })
      .then(function (resp) {
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        return resp.json();
      })
      .then(applyManifest)
      .catch(function () {
        // Static HTML defaults remain visible if opened offline or via file://.
      });
  }

  highlightPlatform();
  syncLatestRelease();
  window.setInterval(syncLatestRelease, AUTO_REFRESH_INTERVAL_MS);
})();
