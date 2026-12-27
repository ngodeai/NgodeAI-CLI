# Changelog

## [Unreleased]

All notable changes to `@ngodeai/natives` will be documented in this file.

## [1.1.0] - 2026-12-27

### Added

- A failed `EditStore.apply` outcome carries `errorKind` (a stable refusal class) and `editErrorKinds()` lists every class.
- Added `exclude` to `grep()` options: glob patterns of files and folders to leave out of a directory search.
- On macOS, `openApplication` also opens a file, folder, or URL in its default application or `ApplicationOpenOptions.app`, and `reveal` shows a file in Finder.

### Changed

- Faster native grep on minified and long lines, ANSI text wrapping, memory reranking, structural code summaries, and edit diff formatting.

### Fixed

- Fixed rerouted parallel Mermaid flowchart edges running over other edges, ports, and labels.
- Fixed built-in `ps` unsupported-option errors not naming the option.
- Fixed `kill %N` on a backgrounded compound command leaving the in-process loop spinning.
- Fixed `sort -t=` failing with "separator must be exactly one character long".
- Fixed macOS `press()` on a control with no press action to suggest `click()`.
- Fixed macOS `ax()`/`find()` leaving unlabeled text fields unnamed instead of using their placeholder.
- Fixed minimized `ruff check --output-format full` output counting code-frame lines as diagnostics.
- Fixed a stack overflow when an edit's path search reached a deeply nested directory tree.
- Fixed `ps` crashing on a non-ASCII character in an option cluster.
- Fixed macOS Finder rename field input being refused.
- Fixed a UTF-8 char-boundary panic parsing `stateDiagram-v2` lines.
- Fixed bash tool `rg`/`fd` finding nothing under a symlinked directory.
- Fixed minimized diff output dropping hunks when a changed line starts with `-- ` or `++ `.
- Fixed Mermaid flowcharts drawing two edges between the same node pair as one line.
- Fixed Mermaid flowchart parsing swallowing leading dashes of spaceless arrows.
- Fixed shell output minimizer cutting short output that fits in 16 KB.

## [1.0.0] - 2026-10-25

### Added

- Initial production release under NgodeAI.
