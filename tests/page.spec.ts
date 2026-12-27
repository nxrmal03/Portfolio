import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

const original: string[] = JSON.parse(readFileSync('tests/original-copy.json', 'utf8'));
const widths = [1920, 1536, 1440, 1280, 1024, 768, 430, 390, 375, 320];

// Spaces around punctuation and separators are layout; the words are what must survive.
const words = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}@.+#]+/gu)?.join(' ') ?? '';

test('every word of the previous page is still on the page', async ({ page }) => {
	await page.goto('/');
	const text = words((await page.locator('body').textContent()) ?? '');
	// The old nav label "Stack" is now the Index heading; the old logo is part of the full name.
	const missing = original.filter((part) => !text.includes(words(part).replace(/^\.+|\.+$/g, '')));
	expect(missing).toEqual([]);
});

for (const width of widths) {
	test(`no horizontal overflow or clipped text at ${width}px`, async ({ page }) => {
		await page.setViewportSize({ width, height: width < 768 ? 800 : 900 });
		await page.goto('/');
		await page.evaluate(() => document.fonts.ready);
		const problems = await page.evaluate(() => {
			const vw = document.documentElement.clientWidth;
			const out: string[] = [];
			if (document.documentElement.scrollWidth > vw) out.push('page scrolls sideways');
			const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
			while (walker.nextNode()) {
				const node = walker.currentNode;
				const parent = node.parentElement!;
				if (!node.textContent?.trim() || parent.closest('.sr-only, .skip, [popover], script, style')) continue;
				const range = document.createRange();
				range.selectNodeContents(node);
				for (const r of range.getClientRects()) {
					if (r.width && (r.left < -1 || r.right > vw + 1)) out.push(node.textContent.trim().slice(0, 40));
				}
			}
			return out;
		});
		expect(problems).toEqual([]);
	});
}

test('every mark and in-page link points at something that exists', async ({ page }) => {
	await page.goto('/');
	const broken = await page.$$eval('a[href^="#"]', (links) =>
		links.map((a) => a.getAttribute('href')!).filter((href) => !document.querySelector(href)),
	);
	expect(broken).toEqual([]);
});

test('the index shows the lines behind the chosen skill, by keyboard', async ({ page }) => {
	await page.goto('/#index');
	await expect(page.getByRole('radio', { name: 'FastAPI' })).toBeChecked();
	await expect(page.locator('.panel:visible a[data-source]')).toHaveText(['LoanDoc AI', 'HashedIn by Deloitte']);
	await page.getByRole('radio', { name: 'FastAPI' }).focus();
	await page.keyboard.press('ArrowUp');
	await expect(page.getByRole('radio', { name: 'RAG Pipelines' })).toBeChecked();
	await expect(page.locator('.panel:visible a[data-source]')).toHaveText(['LoanDoc AI']);
});

test('the mobile menu opens, closes with Escape and closes on follow', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 640 });
	await page.goto('/');
	const menu = page.locator('#menu');
	await page.getByRole('button', { name: 'Menu' }).click();
	await expect(menu).toBeVisible();
	await page.keyboard.press('Escape');
	await expect(menu).toBeHidden();
	await page.getByRole('button', { name: 'Menu' }).click();
	await menu.getByRole('link', { name: 'Work' }).click();
	await expect(menu).toBeHidden();
});

test('the page reads with JavaScript off', async ({ browser, baseURL }) => {
	const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
	const page = await context.newPage();
	await page.goto('/');
	for (const name of ['Projects', 'Work', 'Stack', 'About', 'Connect']) {
		await expect(page.getByRole('heading', { level: 2, name })).toBeAttached();
	}
	await expect(page.getByText('RAG retrieval + agentic reasoning').first()).toBeVisible();
	await context.close();
});
