import { expect, test, type Page } from '@playwright/test';

test.use({ contextOptions: { reducedMotion: 'no-preference' }, viewport: { width: 1440, height: 900 } });

const booted = async (page: Page, url = '/') => {
	await page.goto(url);
	await page.waitForLoadState('load');
	await page.evaluate(() => document.fonts.ready);
	await page.waitForTimeout(400);
};

/** Nothing left pending: no hidden underline, clip, undrawn thread or dimmed light. */
const unfinished = (page: Page, scene: string) =>
	page.locator(scene).evaluate((root) => {
		const out: string[] = [];
		if (root.querySelector('.mk-pending')) out.push('mark');
		if (document.querySelector('.mk-bar')) out.push('bar');
		if ((root as HTMLElement).style.clipPath) out.push('clip');
		for (const path of root.querySelectorAll<SVGPathElement>('.threads path'))
			if (getComputedStyle(path).visibility === 'hidden') out.push('thread');
		const glow = root.querySelector('.glow');
		if (glow && Number(getComputedStyle(glow).opacity) < 1) out.push('glow');
		return out;
	});

test('the name is all there in the first frame, then every mark finishes', async ({ page }) => {
	await page.goto('/', { waitUntil: 'commit' });
	await expect(page.locator('h1')).toContainText('Nirmal');
	await page.waitForTimeout(3200);
	await expect(page.locator('h1')).toHaveText(/Hey, I'm\s*Nirmal/);
	expect(await unfinished(page, '.opening')).toEqual([]);
});

test('any input completes the opening', async ({ page }) => {
	await booted(page);
	await page.keyboard.press('Shift');
	await page.waitForTimeout(100);
	expect(await unfinished(page, '.opening')).toEqual([]);
});

test('the daylight opens with the scroll and closes again', async ({ page }) => {
	await booted(page);
	const clip = () => page.locator('#toolkit').evaluate((el) => (el as HTMLElement).style.clipPath);
	expect(await clip()).toBe('inset(50%)');
	await page.mouse.wheel(0, 270);
	await expect.poll(clip).toMatch(/inset\(\d/);
	await expect(page.locator('.traveller').first()).toBeVisible();
	await page.mouse.wheel(0, 600);
	await expect.poll(clip).toBe('');
	await expect(page.locator('.traveller').first()).toBeHidden();
	await page.mouse.wheel(0, -900);
	await expect.poll(clip).toBe('inset(50%)');
});

test('a jump past LoanDoc AI leaves it finished', async ({ page }) => {
	await booted(page);
	await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
	await page.waitForTimeout(200);
	await page.locator('#loandoc').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
	await page.waitForTimeout(300);
	expect(await unfinished(page, '#loandoc')).toEqual([]);
});

test('LoanDoc AI plays once when scrolled to', async ({ page }) => {
	await booted(page);
	const hit = await page.locator('i.hit').nth(1).evaluate((el) => el.getBoundingClientRect().top + scrollY);
	await page.evaluate((y) => window.scrollTo({ top: y - 950, behavior: 'instant' }), hit);
	await page.waitForTimeout(300);
	await page.mouse.wheel(0, 300);
	await expect.poll(() => unfinished(page, '#loandoc'), { timeout: 4000 }).toEqual([]);
	expect(await unfinished(page, '#loandoc')).toEqual([]);
});

for (const hash of ['#loandoc', '#connect', '#projects']) {
	test(`opening at ${hash} gives a finished page`, async ({ page }) => {
		await booted(page, `/${hash}`);
		for (const scene of ['.opening', '#loandoc']) {
			if (hash === '#loandoc' || scene === '.opening') expect(await unfinished(page, scene)).toEqual([]);
		}
		await expect(page.locator('html')).not.toHaveClass(/intro|veiled/);
	});
}

test('reloading mid-page gives a finished scene', async ({ page }) => {
	await booted(page);
	await page.locator('#loandoc').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
	await page.waitForTimeout(500);
	await page.reload();
	await page.waitForTimeout(1500);
	expect(await unfinished(page, '#loandoc')).toEqual([]);
});

test('following a mark moves focus to the source and Back returns to the claim', async ({ page }) => {
	await booted(page);
	await page.keyboard.press('Shift');
	const claim = page.getByRole('link', { name: 'generative AI workflows (RAG + agentic reasoning)' }).first();
	await claim.click();
	await expect(page.locator('#loandoc-rag')).toBeFocused();
	await expect(page).toHaveURL(/#loandoc-rag$/);
	await page.goBack();
	await expect(claim).toBeFocused();
	await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(50);
});

test('the header never sits on top of text', async ({ page }) => {
	await booted(page);
	const height = await page.evaluate(() => document.body.scrollHeight);
	const bad: number[] = [];
	for (let y = 0; y < height - 900; y += 170) {
		await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y);
		await page.waitForTimeout(230);
		const overlapped = await page.evaluate(() => {
			const header = document.querySelector('.header')!;
			if (header.classList.contains('away')) return false;
			const text: DOMRect[] = [];
			const walker = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
			const range = document.createRange();
			while (walker.nextNode()) {
				const parent = walker.currentNode.parentElement!;
				if (parent.closest('.sr-only, style') || !parent.checkVisibility()) continue;
				range.selectNodeContents(walker.currentNode);
				text.push(...range.getClientRects());
			}
			return [...header.querySelectorAll('.name, .wide a')].some((item) => {
				const a = item.getBoundingClientRect();
				return text.some((b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top);
			});
		});
		if (overlapped) bad.push(y);
	}
	expect(bad).toEqual([]);
});

test('turning motion off mid-way leaves the finished page', async ({ page }) => {
	await booted(page);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.waitForTimeout(200);
	for (const scene of ['.opening', '#toolkit', '#loandoc']) expect(await unfinished(page, scene)).toEqual([]);
	await expect(page.locator('.traveller')).toHaveCount(0);
});

test('if the motion script fails, the page is the static one', async ({ page }) => {
	await page.route('**/_astro/*.js', (route) => route.abort());
	await page.goto('/');
	await page.waitForTimeout(3300);
	await expect(page.locator('html')).not.toHaveClass(/intro|opens|veiled/);
	await expect(page.locator('#toolkit')).toBeVisible();
	await expect(page.locator('.opening a.mk').first()).toHaveCSS('text-decoration-color', 'rgb(241, 151, 89)');
});

test('reduced motion shows everything drawn and nothing moving', async ({ browser, baseURL }) => {
	const context = await browser.newContext({ baseURL, reducedMotion: 'reduce' });
	const page = await context.newPage();
	await booted(page);
	await expect(page.locator('html')).not.toHaveClass(/intro|opens|veiled/);
	for (const scene of ['.opening', '#toolkit', '#loandoc']) expect(await unfinished(page, scene)).toEqual([]);
	await context.close();
});
