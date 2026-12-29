<div align="center">
  <img src="./assets/sonicflow-logo.svg" alt="SonicFlow Logo" width="88" height="88" />
  <h1>SonicFlow</h1>
  <p><strong>Original, offline-first music player for Android &amp; Windows Desktop</strong></p>
  <p>No ads • No tracking • Local music library • Verified HTTPS updates</p>
  <p>
    <a href="https://takshbarot0001-you.github.io/SonicFlow-Downloads/"><strong>🌐 Open Download Website</strong></a>
    &nbsp;•&nbsp;
    <a href="https://github.com/takshbarot0001-you/SonicFlow-Downloads/releases"><strong>📦 All Releases</strong></a>
    &nbsp;•&nbsp;
    <a href="./update-manifest.json"><strong>🔄 Update Manifest</strong></a>
  </p>
</div>

---

## ⬇️ Download SonicFlow v1.0.0

| Platform | Requirements | Direct Download | Status |
| --- | --- | --- | --- |
| **Windows Desktop (x64)** | Windows 10/11 (64-bit) + [VLC 3.x x64](https://www.videolan.org/) | [Download `SonicFlow-1.0.0.exe`](https://github.com/takshbarot0001-you/SonicFlow-Downloads/releases/download/v1.0.0/SonicFlow-1.0.0.exe) | Ready |
| **Android (API 26+)** | Android 8.0 Oreo or newer | *Pending permanent release signing keystore* | Coming soon |

> **Why is this repository separate?** SonicFlow's source code remains in a **private** repository. This public repository contains **only** official downloads, release notes, SHA-256 checksums, installation instructions, and the static download page — never source code, signing keys, or secrets.

---

## ✨ Key Features

- **Real audio playback:** AndroidX Media3 ExoPlayer (background service, notification & lock-screen controls) and Windows `vlcj` / LibVLC 3.x.
- **Local library:** User-authorized scanning (Android MediaStore/SAF, Windows folder picker), Albums, Artists, All Songs, Recently Played, Favourites, and custom Playlists.
- **Instant search:** SQLDelight database with FTS5 full-text search.
- **Player controls:** Queue management, shuffle, repeat (Off / All / One), sleep timer, playback speed (0.5×–2.0×), Dark / Light / AMOLED themes, and Windows keyboard shortcuts.
- **Verified updates:** Built-in HTTPS update checker with SHA-256 integrity checks before launching the official OS installer.

---

## 🔐 SHA-256 Checksums

Always verify your download matches the digest below before installing:

| File | SHA-256 |
| --- | --- |
| `SonicFlow-1.0.0.exe` | `bb18b67fdd7daf96e103a00367839403a2ae8d836048b2cace01712ea612be91` |
| `SonicFlow-1.0.0.apk` | *Pending signed release build* |

**Windows PowerShell verification:**
```powershell
Get-FileHash .\SonicFlow-1.0.0.exe -Algorithm SHA256
```

**Android / Linux / macOS verification:**
```bash
sha256sum SonicFlow-1.0.0.apk
```

---

## 📚 Documentation

- [Installation Guide](./INSTALLATION.md)
- [Security & Integrity Policy](./SECURITY.md)
- [Changelog](./CHANGELOG.md)
- [Machine-readable Update Manifest](./update-manifest.json)
