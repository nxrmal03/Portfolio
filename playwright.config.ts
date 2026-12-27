import { defineConfig } from '@playwright/test';

export default defineConfig({
	testDir: './tests',
	use: {
		baseURL: 'http://localhost:4321',
		// Set PLAYWRIGHT_CHROMIUM to use an already installed browser.
		// Page checks read the finished page. tests/motion.spec.ts turns motion on.
		contextOptions: { reducedMotion: 'reduce' },
		launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM || undefined },
	},
	webServer: {
		command: 'npm run build && npm run preview -- --port 4321',
		url: 'http://localhost:4321',
		// Keep the preview in the foreground: Astro backgrounds it when it detects a coding agent.
		env: { ASTRO_PREVIEW_BACKGROUND: '1' },
		reuseExistingServer: !process.env.CI,
	},
});
