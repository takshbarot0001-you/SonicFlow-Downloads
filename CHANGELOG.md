# Changelog

All notable public releases of **SonicFlow** follow Semantic Versioning (`MAJOR.MINOR.PATCH`).

## [2.5.0] — 2026-12-30

### Improved (Modern Expressive UI Redesign)
- **Richer, Instant-Play Home Screen:** Shows quick action pills (`Explore`, `Live Radio`, `Library`, `Playlists`), a **2-column Quick Picks grid** (local songs first, or real free full-length streams on first launch), a **24/7 Live Radio shelf** with `LIVE` badges, and clean welcoming copy (*"Your music & live radio"*). No more empty library dead-end on first open!
- **Sleeker Library Screen:** Added a **Shuffle** button right next to **Play**, a direct **Playlists** shortcut pill, and an **Explore Free Music** call-to-action in the empty state.
- **Upgraded Now Playing Bar:** Replaced clunky outlined buttons with a clean rounded **4-action quick strip** (`Lyrics`, `Queue`, `EQ`, `Timer`) with live active states and crisp new vector icons (`Radio`, `Equalizer`, `Lyrics`).
- **Artist Page Polish:** Added a **Shuffle** pill next to **Play Artist**.

## [2.4.0] — 2026-12-30

### Added
- **Free To Use (`api.freetouse.com/v3`) Royalty-Free Full-Length Streaming:** Added **1,687+ human-made, royalty-free full-length MP3 tracks** (zero API key, zero usage caps, real WebP artwork, `is_premium` tracks excluded, full artist/platform attribution displayed) inside **Explore → Full Songs** and **Search**!

## [2.3.0] — 2026-12-30

### Improved (Simpler, Cleaner UI — Inspired by Modern Music Apps)
- **Redesigned Explore Screen:** Replaced 10 cluttered tabs and 4 stacked chip bars with **one clean search bar**, **5 focused tabs** (`All`, `Radio`, `India`, `Pop`, `Full Songs`), larger artwork carousels, minimal badges, and a single subtle source line.
- **Favorite / Pin Live Radio Stations:** Tap the heart icon on any 24/7 Bollywood, Hindi, Punjabi, Gujarati, Pop, Lo-Fi, EDM, or Classical station to pin it to the top of Explore.
- **Full-Screen Expressive Synced Lyrics:** Replaced the popup lyrics dialog with a sleek **full-screen auto-scrolling lyrics view** over a dynamic album artwork gradient, bold active line, dimmed surrounding lines, and tap-to-seek.
- **Expanded Playlist Formats:** Added open **PLS** and **XSPF** playlist export/import alongside **M3U / M3U8**.

## [2.2.0] — 2026-12-30

### Added
- **Free 24/7 Live Radio Online Streaming (`Radio Browser` community API):** Zero API key, zero 30-second limit! Stream continuous HTTPS live radio across **Bollywood, Hindi, Punjabi, Gujarati, Pop, Lo-Fi, EDM, Hip-Hop, Rock, Jazz & Classical** with automatic mirror failover (`fi1` → `de2` → `at1` → `de1`), honest codec/bitrate/country badges, and instant **Stream Live** playback on both Android and Windows.
- Added dedicated **Live Radio** tab & 1-tap genre chips right at the front of Explore.

## [2.1.0] — 2026-12-30

### Added
- **Worldwide & Bollywood Legal Music Discovery (Official Apple iTunes Search API):** Search and browse real **Bollywood, Hindi, Punjabi, Gujarati, English Pop, K-Pop, Latin, Rock, Hip-Hop, EDM, Classical, Instrumental & Relaxing** songs with high-res album artwork, **official 30-second HTTPS audio previews**, and **official full-song Apple Music links** — zero API key required and 100% legal.
- **New Explore Tabs:** Added dedicated **Bollywood & India** and **Global Pop** tabs alongside **Full Streams (Audius)** and **Open Archive (Archive.org)**.
- Clear `Preview` vs `Play Full` badges and `Full ↗` external link buttons.

## [2.0.0] — 2026-12-30

### Added
- **Smooth Volume-Ramp Crossfade (0–10s):** Configurable crossfade transitions across track changes on both Android and Windows without dual-decoder RAM bloat.
- **M3U / M3U8 Playlist Import & Export:** Standard `#EXTM3U` / `#EXTINF` codec matching existing library tracks safely.
- **Backup & Safe Pre-Migration Recovery:** Additive JSON export/restore of playlists, favourites, play counts, and followed artists, plus automatic daily pre-migration `sonicflow.db.bak` backups.
- **Library Health & Intelligence:** Duplicate detection (never deletes files automatically), missing-file reference cleanup, folder grouping, DB-level track metadata editing, and transparent rule-based local library recommendations.
- **Android Auto Official Integration:** Upgraded `SonicFlowMediaService` to `MediaLibraryService` with `automotive_app_desc.xml` and browse tree (`Recently Played`, `Favourites`, `All Songs`), plus battery optimization guidance.
- **Windows System Tray & Compact Mini-Player:** Native AWT `SystemTray` menu (`Show`, `Play/Pause`, `Next`, `Previous`, `Quit`) and `Ctrl+Shift+M` compact mini-player mode.
- **Interactive Synced Lyrics & Stream Recovery:** Tap synced lyric lines to seek immediately; automatic single retry on transient HTTPS stream errors; filtered transient `disc_*` IDs out of persisted local queues.

## [1.1.0] — 2026-12-30 *(Internal Build)*

### Added
- **5-Band Audio Equalizer, Bass Boost & Volume Normalization:** Real Android `AudioEffect` (`Equalizer`, `BassBoost`, `LoudnessEnhancer`) and Windows `vlcj`/LibVLC 10-band EQ mapping with 7 presets.
- **Honest Audio Quality Indicator:** Displays actual codec, bitrate, sample rate, and channel count reported by the active playback engine (never fabricated labels).
- **Global & Regional Explore Categories:** 15 real query-backed categories including Global Top Charts, English, Hindi, Bollywood, Gujarati, Punjabi, International, Electronic, EDM, Hip-Hop, Pop, Rock, Classical, Instrumental, and Relaxing.
- **Synced & Offline Lyrics:** Prioritizes local sibling `.lrc` files and embedded `LYRICS` tags (Desktop via `jaudiotagger`) with optional on-demand LRCLIB fallback.
- **Smart Playlists & Listening Statistics:** `Favourites`, `Most Played`, `Recently Played`, and `Recently Added` smart playlists plus total plays, favourites, library duration, and top artist summary.
- **Windows Compact Mini-Player & LibVLC Detection:** Toggle `Ctrl+Shift+M` for compact always-on-top mini-player mode, plus proactive LibVLC runtime status in Settings.

### Security & Fixes
- Enforced strict Authenticode signature check in `WindowsUpdateInstaller` (unsigned executables are no longer accepted solely by checksum match).
- Added `androidSignerSha256` verification in `AndroidUpdateInstaller` and explicit `network_security_config.xml` (`cleartextTrafficPermitted="false"`) for Android API 26–37.
- Fixed remaining stale `FTS5` copy in `SearchScreen.kt`, website, README, and docs (SonicFlow uses universal **FTS4**).
- Upgraded download website with manifest-driven HTTPS links, availability guards (never showing dead links as live), offline error fallback, accessible mobile navigation drawer, FAQ, Troubleshooting, Supported Platforms table, and issue-reporting links.
- Set `"forceUpdate": false` in `update-manifest.json`.

## [1.0.3] — 2026-12-29

### Fixed
- **Critical Android Startup Crash (`no such module: fts5`):** Android's built-in SQLite includes **FTS4**, not **FTS5**, causing v1.0.0–v1.0.2 APKs to crash immediately on Android launch. Switched `tracks_fts` to universal **FTS4** and updated `FtsQuerySanitizer`.
- **Verified on Android 16 (API 36.1) emulator:** Installs and launches cleanly (`COLD`, zero crashes).

### Known Limitation
- Windows `.exe` was **not** uploaded to the `v1.0.3` GitHub Release (`assets: []`).

## [1.0.2] — 2026-12-29

### Added
- **Internet Archive (`archive.org`) Open Audio Provider** inside Explore.
- Idempotent `CREATE TABLE IF NOT EXISTS` upgrade migration for discovery tables inside `SonicFlowDatabaseProvider`.

### Known Issue
- Android APK affected by SQLite `fts5` startup crash (fixed in `v1.0.3`).

## [1.0.1] — 2026-12-29

### Added
- **Explore & Music Discovery** (Audius OML + Apple Music RSS metadata) and hardened Android R8/ProGuard keep rules.

### Known Issue
- Android APK affected by SQLite `fts5` startup crash (fixed in `v1.0.3`).

## [1.0.0] — 2026-12-29

### Added
- Initial Kotlin Multiplatform & Compose Multiplatform music player for Android and Windows Desktop (local library, playlists, queue, sleep timer, playback speed, Media3/vlcj playback, HTTPS in-app updater).

### Known Issue
- Android APK used SQLite `fts5` (unsupported by Android's built-in SQLite) and crashed on launch (fixed in `v1.0.3`).
