# Changelog

All notable public releases of **SonicFlow** follow Semantic Versioning (`MAJOR.MINOR.PATCH`).

## [1.0.1] — 2026-12-29

### Added
- **Explore & Music Discovery:** New Releases, Trending Music, Popular Artists (with opt-in Follow & New Release Alerts), Albums, Discovery Search, and Recently Added local tracks.
- Independent live catalogue caching (`30 min` TTL, deduplication, offline fallback) using authorized public APIs (Audius OML streaming + Apple Marketing Tools RSS metadata/links only).
- HTTPS streaming support in both Android Media3 and Windows `vlcj` playback engines for authorized Open Music License tracks, plus cached HTTPS album artwork loading.

### Fixed
- Hardened Android R8 / ProGuard keep rules (`SonicFlowApplication`, `MainActivity`, `FileProvider`, `androidx.media3.**`, `navigation.**`, `update.**`, `discovery.**`, and `@Serializable` serializers) to prevent stripped-class launch crashes in signed release APKs.

## [1.0.0] — 2026-12-29

### Added
- Original Kotlin Multiplatform & Compose Multiplatform music player for Android and Windows Desktop.
- Real audio playback: AndroidX Media3 ExoPlayer and Windows `vlcj`/LibVLC 3.x.
- Local library scanning, SQLDelight FTS5 search, playlists, favourites, recently played, queue restore, sleep timer, playback speed (0.5x–2.0x), and Windows keyboard shortcuts.
- Cross-platform verified HTTPS in-app update checker.
