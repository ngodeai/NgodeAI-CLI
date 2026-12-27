# Changelog

## [Unreleased]

## [1.1.0] - 2026-12-27

All notable changes to `@ngodeai/tui` will be documented in this file.

### Breaking Changes

- `CoordinationOp` no longer includes `"jobs"`.

### Added

- Added `modelEnds` to `GroupedFileSection`, `title` to `BtwHistoryRecord` and `BtwPanelComponent`, `errorKind` to `EditToolDetails`, the `app.local.open` keybinding, and Vim mode `.` repeat.

### Changed

- Command and eval output panes no longer re-style and re-join their whole output on every frame.

### Fixed

- **Ctrl+V paste was ignored on the first-run NgodeAI key screen and provider sign-in prompts.** The setup wizard and its prompt inputs now expose `pasteText`, so the host's clipboard paste transport lands in the focused field instead of being dropped.
- Fixed pasting an API key or redirect URL into the setup wizard's provider sign-in prompt silently doing nothing.
- Fixed a table's last rows going blank in scrollback when a SIXEL chart was drawn while streaming.
- Fixed Tern MCP tool cards showing only a clipped one-line summary of arguments; cards now include a folded `Args` section.
- Fixed the usage dashboard averaging distinct quota buckets that share a label and window.
- Fixed typo underlines changing when the cursor or selection splits a word.
- Fixed completed `vibe_wait` and `vibe_list` worker cards re-entering scrollback as elapsed time advanced.
- Fixed resuming a session with a recorded tool-call path that cannot be turned into a link.
- Fixed the Agent Hub reordering rows while saved subagents loaded.
- Fixed the BTW history follow-up composer refusing pasted images.
- Fixed long URLs in fenced code blocks opening only their first visual line.
- Fixed the newest inline charts and images showing as placeholders past `tui.maxInlineImages`.
- Fixed Markdown tables in the terminal ignoring column alignment.
- Grep, Glob, Find, and AST Grep result headers wrap a long pattern instead of cutting it off.

## [1.0.10] - 2026-12-05

### Fixed

- **Sub-micro per-token rates in the model browser rendered as `$0`.** A rate below a millionth per million tokens now prints its real digits instead of rounding to free.
- **The `Artificial Decisions` settings group was unregistered**, so `decisions.*` settings were absent from `/settings`.

## [1.0.9] - 2026-11-18

### Added

- `StatusSidebar.setSource()` and `Composer.setSidebarSource()` let the host re-read fast-moving sections at frame time; returned sections merge over the pushed snapshot, so a pane can track live token counts without a new `setState()`.
- `StatusLine.getContextMeter()` exposes the exact used tokens, window, and percent the footer renders (including the collab-guest override), so other surfaces mirror the meter instead of recomputing it.

### Changed

- The footer's context segment is built from `getContextMeter()`, keeping one cache and one rounding rule behind both the status line and any surface that mirrors it.

## [1.0.0] - 2026-10-25

### Added

- Initial production release under NgodeAI.
