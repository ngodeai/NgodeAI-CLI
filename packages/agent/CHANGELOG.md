# Changelog

## [Unreleased]

All notable changes to `@ngodeai/agent` will be documented in this file.

## [1.1.0] - 2026-12-27

### Added

- Added `SummaryOptions.remotePromptCacheKey` and `remoteCompactionPolicyModel()` for remote compaction cache keys.
- Aside providers receive which boundary is polled (`"work"` after tool calls or `"stop"` at the end of a turn).

### Changed

- Remote compaction sends cache and session headers for the endpoint and model the request actually uses.

### Fixed

- Fixed `--max-time` values above about 596 hours aborting the first turn immediately.
- Fixed repeated compaction on small or provider-capped context windows and stale pre-compaction usage counts.
- Fixed native compaction token estimates counting opaque encrypted-state bytes as text.
- Fixed split-turn compaction leaving `session.compacting` context out of the turn-prefix summary.
- Fixed compaction failing and discarding the completed summary when the optional short summary fails.

## [1.0.0] - 2026-10-25

### Added

- Initial production release under NgodeAI.
