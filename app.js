(function () {
  "use strict";

  const ALLOWED_HOSTS = new Set([
    "takshbarot0001-you.github.io",
    "github.com",
    "objects.githubusercontent.com",
    "release-assets.githubusercontent.com",
    "raw.githubusercontent.com",
  ]);
  const SHA256_HEX = /^[a-f0-9]{64}$/i;
  const AUTO_REFRESH_INTERVAL_MS = 10 * 60 * 1000;

  function validateHttpsUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return null;
    try {
      const parsed = new URL(rawUrl.trim());
      if (parsed.protocol !== "https:") return null;
      if (parsed.username || parsed.password) return null;
      if (!ALLOWED_HOSTS.has(parsed.hostname.toLowerCase())) return null;
      return parsed.toString();
    } catch (_e) {
      return null;
    }
  }

  function formatSize(bytes) {
    if (!bytes || typeof bytes !== "number" || bytes <= 0) return null;
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined && value !== null) {
      el.textContent = String(value);
    }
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

  function disableLink(el, label) {
    if (!el) return;
    el.removeAttribute("href");
    el.removeAttribute("download");
    el.classList.add("disabled");
    el.setAttribute("aria-disabled", "true");
    el.textContent = label;
  }

  function enableLink(el, url, label, downloadName) {
    if (!el) return;
    el.href = url;
    if (downloadName) {
      el.setAttribute("download", downloadName);
    } else {
      el.removeAttribute("download");
    }
    el.classList.remove("disabled");
    el.removeAttribute("aria-disabled");
    el.textContent = label;
  }

  function setupMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    function closeMenu() {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  function setupTabs() {
    const tabs = Array.from(document.querySelectorAll(".tab"));
    function activate(tab) {
      const targetId = tab.getAttribute("data-tab");
      tabs.forEach(function (t) {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
        t.tabIndex = active ? 0 : -1;
      });
      document.querySelectorAll(".tab-panel").forEach(function (panel) {
        panel.classList.toggle("active", panel.id === targetId);
      });
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        activate(tab);
      });
      tab.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") {
          const next = tabs[(idx + 1) % tabs.length];
          activate(next);
          next.focus();
        } else if (event.key === "ArrowLeft") {
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          activate(prev);
          prev.focus();
        }
      });
    });
  }

  function setupCopyButtons() {
    document.querySelectorAll("[data-copy-target]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-copy-target");
        const el = id ? document.getElementById(id) : null;
        if (!el) return;
        const text = el.textContent.trim();
        if (!SHA256_HEX.test(text)) {
          showToast("No verified checksum loaded yet.");
          return;
        }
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

  function showManifestError(reason) {
    const banner = document.getElementById("manifest-error-banner");
    const dot = document.getElementById("status-dot");
    if (banner) banner.hidden = false;
    if (dot) {
      dot.classList.remove("online");
      dot.classList.add("offline");
    }
    setText("hero-status-text", "Release metadata unavailable");
    setText(
      "manifest-error-text",
      "Could not load verified update-manifest.json (" + reason + "). Download buttons are paused to prevent broken or unverified downloads."
    );
    disableLink(document.getElementById("hero-android-cta"), "Android APK (Unavailable)");
    disableLink(document.getElementById("hero-windows-cta"), "Windows Installer (Unavailable)");
    disableLink(document.getElementById("android-download-btn"), "Unavailable — retry later");
    disableLink(document.getElementById("windows-download-btn"), "Unavailable — retry later");
  }

  function applyManifest(m) {
    if (!m || typeof m.latestVersion !== "string" || !/^\d+\.\d+\.\d+/.test(m.latestVersion)) {
      throw new Error("invalid version");
    }

    const banner = document.getElementById("manifest-error-banner");
    if (banner) banner.hidden = true;
    const dot = document.getElementById("status-dot");
    if (dot) {
      dot.classList.remove("offline");
      dot.classList.add("online");
    }

    const version = "v" + m.latestVersion;
    document.title = "SonicFlow " + version + " — Official Downloads";
    setText("hero-status-text", "Latest release: " + version + " • " + (m.releaseDate || ""));
    setText("notes-version", version);
    setText("notes-date", m.releaseDate || "");
    setText("release-notes-body", m.releaseNotes || "");
    setText("android-version", version);
    setText("windows-version", version);
    setText("chk-android-ver", version);
    setText("chk-windows-ver", version);

    // Android strictly driven by manifest URL + valid SHA-256 + availability flag
    const androidUrl = validateHttpsUrl(m.androidDownloadUrl);
    const androidHashOk = typeof m.androidSha256 === "string" && SHA256_HEX.test(m.androidSha256);
    const androidReady = m.androidAvailable !== false && Boolean(androidUrl) && androidHashOk;

    if (androidReady) {
      enableLink(document.getElementById("hero-android-cta"), androidUrl, "Download for Android (" + version + ")", "SonicFlow-" + m.latestVersion + ".apk");
      enableLink(document.getElementById("android-download-btn"), androidUrl, "Download Android APK (" + version + ")", "SonicFlow-" + m.latestVersion + ".apk");
      setText("android-size", formatSize(m.androidSizeBytes) || "Verified");
      setText("android-status-note", "Check for updates inside SonicFlow, download the update and confirm installation.");
      setText("android-sha256", m.androidSha256.toLowerCase());
    } else {
      disableLink(document.getElementById("hero-android-cta"), "Android APK (Pending)");
      disableLink(document.getElementById("android-download-btn"), "Not yet published for " + version);
      setText("android-size", "Pending");
      setText("android-status-note", "Android artifact for " + version + " is not yet published or verified.");
      setText("android-sha256", "Pending release");
    }

    if (typeof m.androidSignerSha256 === "string" && SHA256_HEX.test(m.androidSignerSha256)) {
      setText("android-signer-sha256", m.androidSignerSha256.toLowerCase());
    } else {
      setText("android-signer-sha256", "Not provided");
    }

    // Windows strictly driven by manifest URL + valid SHA-256 + availability flag
    const windowsUrl = validateHttpsUrl(m.windowsDownloadUrl);
    const windowsHashOk = typeof m.windowsSha256 === "string" && SHA256_HEX.test(m.windowsSha256);
    const windowsReady = m.windowsAvailable !== false && Boolean(windowsUrl) && windowsHashOk;

    if (windowsReady) {
      enableLink(document.getElementById("hero-windows-cta"), windowsUrl, "Download for Windows (" + version + ")");
      enableLink(document.getElementById("windows-download-btn"), windowsUrl, "Download Windows Installer (" + version + ")");
      setText("windows-size", formatSize(m.windowsSizeBytes) || "Verified");
      setText("windows-status-note", m.windowsPublisher
        ? "Signed by " + m.windowsPublisher + ". Preserves library and settings."
        : "Not yet Authenticode-signed. Verify SHA-256 manually before running.");
      setText("windows-sha256", m.windowsSha256.toLowerCase());
    } else {
      disableLink(document.getElementById("hero-windows-cta"), "Windows Installer (Pending Upload)");
      disableLink(document.getElementById("windows-download-btn"), "Pending GitHub Release Upload");
      setText("windows-size", formatSize(m.windowsSizeBytes) || "Pending");
      setText("windows-status-note", "Windows installer asset is not yet uploaded to GitHub Releases. Button activates automatically once published.");
      setText("windows-sha256", windowsHashOk ? m.windowsSha256.toLowerCase() + " (awaiting upload)" : "Pending release");
    }

    setText(
      "windows-signing-label",
      m.windowsPublisher ? "Authenticode: " + m.windowsPublisher : "Not yet Authenticode-signed"
    );

    const prevContainer = document.getElementById("previous-releases-container");
    if (prevContainer && Array.isArray(m.previousReleases) && m.previousReleases.length > 0) {
      prevContainer.innerHTML = "";
      m.previousReleases.forEach(function (rel) {
        const row = document.createElement("div");
        row.className = "checksum-row";
        const info = document.createElement("div");
        const title = document.createElement("div");
        title.className = "checksum-label";
        title.textContent = "SonicFlow v" + (rel.version || "?") + (rel.releaseDate ? " (" + rel.releaseDate + ")" : "");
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
    setText("live-sync-label", "• Synced (" + hh + ":" + mm + ")");
  }

  function syncLatestRelease() {
    const cacheBuster = Math.floor(Date.now() / 60000);
    fetch("./update-manifest.json?t=" + cacheBuster, { cache: "no-store" })
      .then(function (resp) {
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        return resp.json();
      })
      .then(applyManifest)
      .catch(function (err) {
        showManifestError(err && err.message ? err.message : "network error");
      });
  }

  setupMobileNav();
  setupTabs();
  setupCopyButtons();
  highlightPlatform();
  syncLatestRelease();
  window.setInterval(syncLatestRelease, AUTO_REFRESH_INTERVAL_MS);
})();
