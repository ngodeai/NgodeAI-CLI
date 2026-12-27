import { afterEach, beforeAll, beforeEach, describe, expect, it, spyOn, vi } from "bun:test";
import { initTheme } from "@ngodeai/tui/theme";
import type { SetupHost, SetupUiHost } from "../src/setup/scenes/types";
import { ngodeaiSignInScene } from "../src/setup/scenes/ngodeai-signin";
import { SETUP_SPLASH_MS } from "../src/setup/scenes/splash";
import { SetupWizardComponent } from "../src/setup/wizard-overlay";

let clock = 0;

function advance(ms: number): void {
	clock += ms;
	vi.advanceTimersByTime(ms);
}

beforeAll(async () => {
	await initTheme();
});

beforeEach(() => {
	clock = 0;
	spyOn(performance, "now").mockImplementation(() => clock);
	vi.useFakeTimers();
});

afterEach(() => {
	vi.useRealTimers();
	vi.restoreAllMocks();
});

describe("NgodeAI sign-in setup paste", () => {
	it("routes a non-bracketed paste (Ctrl+V) into the key field and submits the pasted key", async () => {
		let submittedKey: string | undefined;
		const authStorage = {
			keys: { peek: async () => undefined, source: () => undefined },
			credentials: { has: () => false },
			oauth: {
				async login(_provider: string, ctrl: { onPrompt: (p: unknown) => Promise<string> }) {
					submittedKey = await ctrl.onPrompt({});
				},
			},
		} as unknown as SetupHost["authStorage"];
		const ui: SetupUiHost = {
			ui: {
				terminal: { rows: 40 },
				showOverlay: () => ({ hide() {}, setHidden() {}, isHidden: () => false }) as never,
				setFocus() {},
				requestRender() {},
				invalidate() {},
			},
		};
		const host = {
			...ui,
			statusLine: undefined,
			composerShape: "claude",
			symbolPreset: "unicode",
			colorBlindMode: false,
			disabledProviders: [],
			authStorage,
			modelSource: {} as never,
			getModels: () => ({ available: [], all: [], current: undefined }),
			refreshModels: async () => {},
			selectModel: async () => {},
			refreshProvider: async () => {},
			saveComposerShape: async () => {},
			saveSymbolPreset: () => {},
			saveColorBlindMode: () => {},
			saveTheme: () => {},
			captureBrowserSession: async () => "",
			copyToClipboard: async () => {},
			openInBrowser: () => {},
			markComplete: async () => {},
			playWelcomeIntro: () => {},
			showError: () => {},
		} as unknown as SetupHost;

		const wizard = new SetupWizardComponent(host, [ngodeaiSignInScene]);
		void wizard.run();
		try {
			advance(SETUP_SPLASH_MS);
			advance(500); // scene transition
			wizard.handleInput("\r"); // account phase → key phase
			wizard.pasteText("ngodeai_live_pasted_key");
			expect(wizard.render(100).join("\n")).toContain("•");
			wizard.handleInput("\r");
			await Promise.resolve();
			expect(submittedKey).toBe("ngodeai_live_pasted_key");
		} finally {
			wizard.dispose();
		}
	});
});
