# SonicFlow Security & Integrity Policy

- **HTTPS only:** The in-app updater accepts only `https://` URLs on trusted GitHub domains.
- **SHA-256 verification:** Every downloaded update is hashed locally and deleted immediately on mismatch.
- **Android signing verification:** In-app updates verify that the APK package ID (`com.sonicflow.music`), higher `versionCode`, and signing certificate match the installed app.
- **Windows verification:** In-app updates verify SHA-256 and inspect Authenticode signatures when present. Unsigned builds are clearly labeled until a trusted code-signing certificate is configured.
- **Official OS installers only:** SonicFlow never performs silent installs, requests root access, or asks users to disable Play Protect, Microsoft Defender, or SmartScreen.
- **Privacy:** SonicFlow is offline-first with no analytics, ads, tracking SDKs, or user accounts.
