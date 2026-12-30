# SonicFlow Installation Guide

## Android (API 26+ / Android 8.0+)

1. Download the official signed `SonicFlow-<version>.apk` from the [download website](https://takshbarot0001-you.github.io/SonicFlow-Downloads/) or GitHub Releases.
2. Verify its SHA-256 checksum matches `update-manifest.json`.
3. Open the downloaded APK and approve Android's standard installation confirmation.
4. For future updates: check for updates inside SonicFlow, download the update, verify SHA-256, package ID (`com.sonicflow.music`), higher `versionCode`, and signing certificate, and confirm installation in Android's installer UI.
5. Do **not** disable Google Play Protect.

## Windows Desktop (Windows 10 / 11 x64)

1. Install 64-bit **VLC Media Player (3.x)** from [videolan.org](https://www.videolan.org/vlc/) (provides `libvlc.dll` for audio playback).
2. Download `SonicFlow-<version>.exe` from the download website (when listed as available) or GitHub Releases.
3. Verify its SHA-256 checksum in PowerShell:
   ```powershell
   Get-FileHash .\SonicFlow-<version>.exe -Algorithm SHA256
   ```
4. Run the installer. It installs per-user and requires no administrator privileges.
5. Updating preserves your library, playlists, favourites, and settings in `%LOCALAPPDATA%\SonicFlow\data\`.
6. **Code-signing notice:** Until a trusted Authenticode certificate is configured, SonicFlow's in-app Windows updater refuses automatic installation of unsigned executables. Do **not** disable Microsoft Defender or SmartScreen.
