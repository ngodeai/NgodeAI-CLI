# Changelog

## [Unreleased]

All notable changes to `@ngodeai/catalog` will be documented in this file.

## [1.1.0] - 2026-12-27

### Breaking Changes

- Renamed the `task-sibling-prompt-cache` axis to `shared-prompt-cache` (catalog field `sharedPromptCache`).

### Added

- Added the `requiresThinkingPresence` model compat axis (`requires-thinking-presence`).
- Added `resolveAnthropicApiVersion()` for Anthropic model discovery.
- OpenCode Go lanes opt into shared prompt caching.
- Added Factory Droid's image models to the `image` role's choices.
- Added the `extended-cache-ttl-beta` compat axis.

### Changed

- Google Antigravity login uses PKCE and the `aicode` scope; model discovery keeps each account's per-tier metadata; `User-Agent` reports the native build for the host OS.
- Devin requests identify as Devin CLI 3000.11.205.
- llama.cpp login instructions list both default local base URLs.

### Fixed

- Fixed OpenCode Go `gemini-4-argon` routing to native Gemini.
- Fixed DeepSeek V4 Pro cost estimates using Flash rates.
- Fixed Anthropic refusal fallbacks redeeming fallback credit correctly.
- Fixed Step 5 Preview reasoning choices to low, medium, and high.
- Fixed GPT-6 Sol/Luna and MiniMax-M3 long-context usage estimates.
- Fixed Xiaomi Token Plan login and default model selection after the V2.5 retirement.
- Fixed GPT-5.6 Sol long-context pricing.
- Fixed DeepSeek vision limits for the catalog endpoint.
- Fixed Devin model discovery timeout and per-model context windows.
- Fixed LiteLLM `mode: decisions` groups being listed as chat models.
- Removed retired Anthropic models from the bundled catalog and discovery.
- Fixed Kimi Code K3 pricing to include cache-write rates.

## [1.0.0] - 2026-10-25

### Added

- Initial production release under NgodeAI.
