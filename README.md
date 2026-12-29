<div align="center">
  <img src="./assets/sonicflow-logo.svg" alt="SonicFlow Logo" width="88" height="88" />
  <h1>SonicFlow</h1>
  <p><strong>Original, offline-first music player for Android &amp; Windows Desktop</strong></p>
  <p>No ads • No tracking • Local music library • Verified HTTPS updates</p>
  <p>
    <a href="https://takshbarot0001-you.github.io/SonicFlow-Downloads/"><strong>🌐 Open Download Website</strong></a>
    &nbsp;•&nbsp;
    <a href="https://github.com/takshbarot0001-you/SonicFlow-Downloads/releases/tag/v1.0.0"><strong>📦 Download Release v1.0.0</strong></a>
    &nbsp;•&nbsp;
    <a href="./update-manifest.json"><strong>🔄 Update Manifest</strong></a>
  </p>
</div>

---

## ⬇️ Download SonicFlow v1.0.0

| Platform | File | Size | Direct Download Link | Notes |
| --- | --- | ---: | --- | --- |
| **Android (API 26+)** | `SonicFlow-1.0.0-debug.apk` | 19.9 MB | [**⬇️ Download Android APK**](https://github.com/takshbarot0001-you/SonicFlow-Downloads/releases/download/v1.0.0/SonicFlow-1.0.0-debug.apk) | Debug-signed **preview/test build** (installable on Android 8.0+; production releases will use a permanent release keystore) |
| **Windows Desktop (x64)** | `SonicFlow-1.0.0.exe` | 81.6 MB | [**⬇️ Download Windows Installer**](https://github.com/takshbarot0001-you/SonicFlow-Downloads/releases/download/v1.0.0/SonicFlow-1.0.0.exe) | Per-user installer for Windows 10/11 64-bit (requires [VLC 3.x x64](https://www.videolan.org/)) |

> **All release files & checksums:** [GitHub Release v1.0.0](https://github.com/takshbarot0001-you/SonicFlow-Downloads/releases/tag/v1.0.0)
>
> **Note:** SonicFlow's source code remains in a **private** repository. This public repository contains **only** official downloads, release notes, SHA-256 checksums, installation instructions, and the static download page.

---

## 🔐 SHA-256 Checksums

Always verify your download matches the digest below before installing:

| File | SHA-256 |
| --- | --- |
| `SonicFlow-1.0.0-debug.apk` | `345e09f361b9b7ab35ec77c85c880af929eabe9e9d4ba7d3666bd90739501346` |
| `SonicFlow-1.0.0.exe` | `bb18b67fdd7daf96e103a00367839403a2ae8d836048b2cace01712ea612be91` |

**Windows PowerShell verification:**
```powershell
Get-FileHash .\SonicFlow-1.0.0.exe -Algorithm SHA256
```

**Android / Linux / macOS verification:**
```bash
sha256sum SonicFlow-1.0.0-debug.apk
```

---

## ✨ Key Features

- **Real audio playback:** AndroidX Media3 ExoPlayer (background service, notification & lock-screen controls) and Windows `vlcj` / LibVLC 3.x.
- **Local library:** User-authorized scanning (Android MediaStore/SAF, Windows folder picker), Albums, Artists, All Songs, Recently Played, Favourites, and custom Playlists.
- **Instant search:** SQLDelight database with FTS5 full-text search.
- **Player controls:** Queue management, shuffle, repeat (Off / All / One), sleep timer, playback speed (0.5×–2.0×), Dark / Light / AMOLED themes, and Windows keyboard shortcuts.
- **Verified updates:** Built-in HTTPS update checker with SHA-256 integrity checks before launching the official OS installer.

---

## 📚 Documentation

- [Installation Guide](./INSTALLATION.md)
- [Security & Integrity Policy](./SECURITY.md)
- [Changelog](./CHANGELOG.md)
- [Machine-readable Update Manifest](./update-manifest.json)
