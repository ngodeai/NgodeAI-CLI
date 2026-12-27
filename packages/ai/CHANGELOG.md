# Changelog

## [Unreleased]

All notable changes to `@ngodeai/ai` will be documented in this file.

## [1.1.0] - 2026-12-27

### Breaking Changes

- `[OI]RequestSetupModel` now requires the catalog-policy fields (`api`, `reasoning`).

### Added

- `PI_ANTHROPIC_API_VERSION=2026-10-21` sends that API version to the official Anthropic API; sampling parameters are omitted under it.
- OpenCode Go shared prompt-cache lanes send `x-opencode-session` so Task siblings, forks, and their parent reuse one gateway cache.
- Added `compat.requiresThinkingPresence` support and `resolveAnthropicApiVersion()`.

### Changed

- Reduced CPU spent preparing tool schemas on every model call.
- Google Antigravity requests carry the official client's labels, per-tier model metadata, step numbering, and `Accept-Encoding: gzip`.

### Fixed

- Anthropic-compatible endpoints requiring a `thinking` block no longer replay a 400 on turns answered without reasoning.
- Anthropic streams cut after `message_start` are treated as retryable truncations.
- Fixed Kimi Code, Z.AI, and ClinePass usage polls logging warnings for unmetered accounts.
- Fixed Codex credit-billed Business/Enterprise seats showing no limits; spend cap now reported.
- Fixed overlapping [OC] requests closing another request's WebSocket.
- Fixed Codex WebSocket turns dying with `unsupported_native_inflight_message`.
- Fixed OpenRouter native failures and malformed Responses replaying before recovery.
- Fixed Xiaomi MiMo login after the V2.5 retirement and `ttp-` Token Plan keys.
- Fixed non-streaming requests reporting a missing API key when the credential resolver failed.
- Fixed Claude subagents with large structured output schemas.
- Fixed auth-gateway requests with an unsupported thinking effort.
- Fixed Codex requests failing when a tool schema declares an array without `items`.
- Fixed Anthropic tools whose parameters are a root `anyOf`/`oneOf`/`allOf` of objects.
- Fixed OAuth logins failing with `invalid_grant` after a slow refresh.
- Fixed a declined Claude tool call still running after a server-side fallback model took over.
- Added 1h prompt caching and cache warming on Factory Droid's Claude models.
- Fixed Factory Droid accounts whose login token lacks an organization.
- Added image generation and editing through a Factory Droid login.
- Fixed [OI]-compatible chat completions with Anthropic-style prompt caching re-sending tool calls uncached.
- Fixed native Google requests timing out after ~5 minutes of slow prefill.
- Fixed `model.loopGuard` being ignored for providers routed through shared option mapping.
- Fixed Google thinking output cap leaving no room for the answer.
- Fixed GitLab Duo Agent flow validation with HTML comments and rejected session closes.
- Fixed Cursor GitHub/Google login email and X Subscription usage metering.

## [1.0.9] - 2026-11-18

### Fixed

- GitLab Duo Workflow MCP tool calls are dispatched by their bare tool name: any `mcp__<server>__<tool>` prefix the workflow chooses is stripped before matching, instead of only the one prefix this client used to emit.

## [1.0.0] - 2026-10-25

### Added

- Initial production release under NgodeAI.
