# Changelog

## [Unreleased]

All notable changes to `@ngodeai/utils` will be documented in this file.

## [1.1.0] - 2026-12-27

### Added

- Added `parseHeifImageMimeType()` to identify HEIC, HEIF, and AVIF images from a file header.
- Added `$whichAll()` to return every PATH match for a command in PATH order.

### Changed

- Faster lenient JSONL session parsing when recovering past malformed lines.

### Fixed

- `setProcessName()` no longer assigns `process.title` on Windows, where it overwrites the shared console title.
- Fixed inline code spans rendering flush against surrounding text when a backslash preceded the closing backtick.

## [1.0.9] - 2026-11-18

### Fixed

- `NGODEAI_PROFILE` was listed twice in the profile env-key table; the duplicate is gone and `PI_PROFILE` remains the single legacy alias.

## [1.0.0] - 2026-10-25

### Added

- Initial production release under NgodeAI.
