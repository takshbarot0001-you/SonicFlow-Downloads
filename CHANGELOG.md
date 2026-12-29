# Changelog

All notable public releases of **SonicFlow** follow Semantic Versioning (`MAJOR.MINOR.PATCH`).

## [1.0.0] — 2026-12-29

### Added
- Original Kotlin Multiplatform & Compose Multiplatform music player for Android and Windows Desktop.
- Real audio playback: AndroidX Media3 ExoPlayer (background service, notification, lock screen) and Windows vlcj/LibVLC 3.x.
- Local library scanning with user-authorized permissions (Android MediaStore/SAF) and folder picker (Windows).
- Persistent SQLDelight database with FTS5 instant search, playlists, favourites, recently played, and queue restore.
- Sleep timer, playback speed (0.5x–2.0x), shuffle, repeat (Off / All / One), and Windows keyboard shortcuts.
- Dark, Light, and AMOLED themes.
- Cross-platform verified HTTPS in-app update checker.
