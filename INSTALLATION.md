# SonicFlow Installation Guide

## Android (API 26+ / Android 8.0+)

1. Download the official signed `SonicFlow-<version>.apk` from the download page or GitHub Releases.
2. Verify its SHA-256 checksum matches `update-manifest.json`.
3. Open the downloaded APK and approve Android's standard installation confirmation.
4. For future in-app updates, SonicFlow checks the SHA-256 checksum, application ID (`com.sonicflow.music`), version code, and signing certificate before opening Android's installer confirmation UI.
5. Do **not** disable Google Play Protect.

## Windows Desktop (Windows 10 / 11 x64)

1. Ensure 64-bit **VLC Media Player (3.x)** is installed (provides `libvlc.dll` for local audio decoding).
2. Download `SonicFlow-<version>.exe` from the download page or GitHub Releases.
3. Verify its SHA-256 checksum in PowerShell:
   ```powershell
   Get-FileHash .\SonicFlow-1.0.0.exe -Algorithm SHA256
   ```
4. Run the installer. It installs per-user and requires no administrator privileges.
5. Updating preserves your library, playlists, favourites, and settings in `%LOCALAPPDATA%\SonicFlow\data\`.
6. Do **not** disable Microsoft Defender or SmartScreen.
