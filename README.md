<div align="center">
  <img src="./assets/sonicflow-logo.svg" alt="SonicFlow Logo" width="88" height="88" />
  <h1>SonicFlow</h1>
  <p><strong>Original, offline-first music player for Android &amp; Windows Desktop</strong></p>
  <p>No ads • No tracking • Local music library • Verified HTTPS updates</p>
  <p>
    <a href="https://takshbarot0001-you.github.io/SonicFlow-Downloads/releases/SonicFlow-1.0.0.apk"><strong>⬇️ Download Android APK (v1.0.0)</strong></a>
    &nbsp;•&nbsp;
    <a href="https://takshbarot0001-you.github.io/SonicFlow-Downloads/"><strong>🌐 Download Website</strong></a>
    &nbsp;•&nbsp;
    <a href="https://github.com/takshbarot0001-you/SonicFlow-Downloads/releases/tag/v1.0.0"><strong>📦 Release Notes</strong></a>
  </p>
</div>

---

## ⬇️ Download SonicFlow v1.0.0 (Direct Download)

Click a link below to **immediately start downloading**:

| Platform | File | Size | Direct Download Link | Status |
| --- | --- | ---: | --- | --- |
| **Android (API 26+)** | `SonicFlow-1.0.0.apk` | 2.78 MB | [**⬇️ Download Android Release APK**](https://takshbarot0001-you.github.io/SonicFlow-Downloads/releases/SonicFlow-1.0.0.apk) | ✅ **Live (Signed Release v2)** |
| **Android (Alternate CDN)** | `SonicFlow-1.0.0.apk` | 2.78 MB | [**⬇️ Download (raw.githubusercontent.com)**](https://raw.githubusercontent.com/takshbarot0001-you/SonicFlow-Downloads/main/releases/SonicFlow-1.0.0.apk) | ✅ **Live** |
| **Windows Desktop (x64)** | `SonicFlow-1.0.0.exe` | 81.6 MB | [**⬇️ Download Windows Installer**](https://github.com/takshbarot0001-you/SonicFlow-Downloads/releases/download/v1.0.0/SonicFlow-1.0.0.exe) | Attach on [Release v1.0.0](https://github.com/takshbarot0001-you/SonicFlow-Downloads/releases/edit/v1.0.0) |

> **Note:** SonicFlow's source code remains in a **private** repository. This public repository contains **only** official release downloads, release notes, SHA-256 checksums, installation instructions, and the static download page.

---

## 🔐 SHA-256 Checksums

Always verify your download matches the digest below before installing:

| File | SHA-256 |
| --- | --- |
| `SonicFlow-1.0.0.apk` | `b5ba620d6f846eb948dea30d7180c76c61c0e12fdb01e24fac6487c04821a69e` |
| `SonicFlow-1.0.0.exe` | `bb18b67fdd7daf96e103a00367839403a2ae8d836048b2cace01712ea612be91` |

**Android APK Signing Certificate (SHA-256):**  
`24c697dbd87b12c7040ec74322efe5fc7aa0cb13d6324bf721a1671e741e4420` (RSA 4096-bit, APK Signature Scheme v2)

**Verify locally:**
```powershell
# Windows PowerShell
Get-FileHash .\SonicFlow-1.0.0.apk -Algorithm SHA256
Get-FileHash .\SonicFlow-1.0.0.exe -Algorithm SHA256
```

---

## ✨ Key Features

- **Real audio playback:** AndroidX Media3 ExoPlayer (background service, notification & lock-screen controls) and Windows `vlcj` / LibVLC 3.x.
- **Local library:** User-authorized scanning (Android MediaStore/SAF, Windows folder picker), Albums, Artists, All Songs, Recently Played, Favourites, and custom Playlists.
- **Instant search:** SQLDelight database with FTS5 full-text search.
- **Player controls:** Queue management, shuffle, repeat (Off / All / One), sleep timer, playback speed (0.5×–2.0×), Dark / Light / AMOLED themes, and Windows keyboard shortcuts.
- **Verified updates:** Built-in HTTPS update checker with SHA-256 and signing-certificate checks before launching the official OS installer.

---

## 📚 Documentation

- [Installation Guide](./INSTALLATION.md)
- [Security & Integrity Policy](./SECURITY.md)
- [Changelog](./CHANGELOG.md)
- [Machine-readable Update Manifest](./update-manifest.json)
