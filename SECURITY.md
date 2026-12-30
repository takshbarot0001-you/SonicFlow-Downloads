# SonicFlow Security & Integrity Policy

- **HTTPS only:** The in-app updater and download website accept only `https://` URLs on allowlisted GitHub domains. Android explicitly disables cleartext traffic via `network_security_config.xml`.
- **SHA-256 verification:** Every downloaded update is hashed locally and deleted immediately on mismatch.
- **Android signing verification:** In-app updates verify that the APK package ID (`com.sonicflow.music`), strictly higher `versionCode`, installed signing certificate, and manifest `androidSignerSha256` fingerprint all match.
- **Windows verification:** In-app updates verify SHA-256 and enforce valid Authenticode code signing. Unsigned Windows executables are refused by the in-app updater until a trusted publisher certificate is configured.
- **Official OS installers only:** SonicFlow never performs silent installs, requests root access, or asks users to disable Play Protect, Microsoft Defender, or SmartScreen.
- **Privacy:** SonicFlow is offline-first with no analytics, ads, tracking SDKs, or user accounts.
