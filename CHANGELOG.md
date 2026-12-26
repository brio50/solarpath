# Changelog

## [1.0.3] - 2026-12-26

### Added
- MIT License
- Legal popup in the footer with License and Privacy tabs
- Cookie consent banner for Google Analytics, which is given the page address without the place, coordinates, date or facing direction

## [1.0.2] - 2026-05-09

### Changed
- Mobile facing control: slider replaced with N / E / S / W cardinal buttons (90° intervals) below the `md` breakpoint; degree text input remains for custom values

## [1.0.1] - 2026-04-27

### Fixed
- Window dot tooltips now show correct local time for the displayed location, including DST. Previously, times used a longitude-rounded UTC offset (PST for Seattle year-round), making them 1 hour early in summer. Now uses IANA timezone lookup (`tz-lookup`) with `Intl.DateTimeFormat`, so times reflect the actual local clock at the selected coordinates.

## [1.0.0] - 2026-04-27

### Changed
- Extracted shared utilities to `solar.js`: `normalizeAzimuth`, `relativeAzimuth`, `fmtLocationTime`, `formatDuration` — eliminating duplicate logic across `App.jsx`, `WindowDots.jsx`, `SideView.jsx`
- `updateCoords` helper in `App.jsx` consolidates three repeated paired-setter blocks for lat/lon state
- Projector lambdas in `TopView` and `SideView` defined once as a local constant and shared across season + today renders
- Test suite expanded with 20 new tests covering all four new utilities; stale viewBox dimension assertions corrected; redundant duplicate viewBox test removed

## [0.6.3] - 2026-04-27

### Fixed
- Sun exposure times in the legend now display in the location's local timezone instead of the browser's timezone; times are derived from UTC offset calculated from longitude (`round(lon / 15)` hours)

## [0.6.2] - 2026-04-27

### Fixed
- Rapid facing slider drag no longer crashes the app; debounced `history.replaceState` to prevent browser SecurityError from rate-limit (>100 calls/30s)

## [0.6.1] - 2026-04-27

### Changed
- Search/lat-lon toggle buttons now match in style (zinc, no green)
- lat/lon input fields commit on Enter key and blur
- Input focus ring changed from emerald to zinc

## [0.6.0] - 2026-04-27

### Added
- URL-shareable state: lat, lon, date, facing, and location name encoded as query params so any view can be bookmarked or linked directly
- Share button in navbar copies the live URL to clipboard and flashes "Copied!" for 2 s; hover tooltip shows the exact URL that will be copied
- App initializes from URL params on load, falling back to Seattle defaults

## [0.5.0] - 2026-04-27

### Added
- Orbitron font for "Solar Path" title in sticky navbar

### Changed
- App layout: controls card replaced with sticky navbar; background gradient applied to root
- Sun data table removed as a separate side panel; Sun In / Sun Out / Duration now shown inline within each legend pill
- Legend now accepts `sunWindows` prop directly instead of recomputing from lat/lon/date
- Test suite updated for v0.4.0 features: gradient arc `<line>` elements, `sunWindows` prop, SunSymbol now-dot (r=3.5 + 8 rays)
- Tests added for TopView WindowDots and explicit null-window cases in both views

## [0.4.0] - 2026-04-27

### Added
- Sun data table (right panel): Sun In / Sun Out / Duration per season, updates with facing and location
- Sun symbol (yellow rays) for the now-dot position marker

### Changed
- Arc rendering: intensity gradient via opacity (0.15→1.0) and stroke width (0.5→2.5 px), both driven by `sin(elevation)`; stroke width normalized per-arc so all seasons peak at the same width
- `sunWindowTimes` computed once per render via `useMemo`, shared across table and hover dots in both views
- Removed sunrise/sunset ↑↓ markers from arcs and legend
- Removed peak elevation and daylight hours from legend pills
- Top view horizon ellipse changed from blue to light grey to match radial guide lines

## [0.3.1] - 2026-04-27

### Added
- Test suite covering `dayOfYear`, `doyToDate`, `sunWindowTimes`, and `COLORS` in `solar.js`
- Tests for now-dot rendering and rise/set markers in TopView and SideView
- Tests for BehindZone rects and WindowDots in SideView

## [0.3.0] - 2026-04-26

### Added
- GitHub Pages deployment via GitHub Actions

### Changed
- Migrated controls to shadcn-style Input and Slider components (Radix UI)
- Replaced inline styles with Tailwind CSS classes throughout
- Tightened layout and visual consistency between Top and Side views

## [0.2.0] - 2026-04-26

### Added
- Dark theme with Inter font and background gradient
- Location search (Nominatim/OpenStreetMap) with geolocation button
- Direct lat/lon entry as collapsible alternative
- shadcn-style controls card with Radix UI slider
- Pill-badge legend with per-season peak elevation and daylight hours
- Bordered diagram containers with overlay view labels

## [0.1.0] - 2026-04-26

### Added
- Initial release: dual SVG sun path diagrams, Seattle default, facing slider
