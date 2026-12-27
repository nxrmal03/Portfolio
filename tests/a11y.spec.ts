import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

for (const [width, height] of [
	[1440, 900],
	[390, 844],
] as const) {
	test(`no axe violations at ${width}px`, async ({ page }) => {
		await page.setViewportSize({ width, height });
		await page.goto('/');
		const { violations } = await new AxeBuilder({ page }).analyze();
		expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
	});
}

/**
 * Contrast against the rendered background, which axe cannot judge over gradients.
 * Text is hidden, the page photographed, and each line compared with the worst
 * 12px patch behind it.
 */
async function lowContrast(page: Page) {
	const boxes = await page.evaluate(() => {
		const out: { t: string; c: string; need: number; x: number; y: number; w: number; h: number }[] = [];
		const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
		while (walker.nextNode()) {
			const node = walker.currentNode;
			const parent = node.parentElement!;
			if (!node.textContent?.trim() || parent.closest('.sr-only, .skip, [popover], script, style')) continue;
			if (!parent.checkVisibility()) continue;
			const style = getComputedStyle(parent);
			const size = parseFloat(style.fontSize);
			const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
			// Text on its own solid fill (the control, the chosen skill) is left to axe.
			if (parent.closest('.control, input:checked + span')) continue;
			const range = document.createRange();
			range.selectNodeContents(node);
			for (const r of range.getClientRects()) {
				out.push({
					t: node.textContent.trim().slice(0, 30),
					c: style.color,
					need: large ? 3 : 4.5,
					x: r.x,
					y: r.y + scrollY,
					w: r.width,
					h: r.height,
				});
			}
		}
		const hide = document.createElement('style');
		hide.textContent =
			'*{color:transparent!important;text-decoration-color:transparent!important;border-bottom-color:transparent!important}.threads{display:none}';
		document.head.append(hide);
		return out;
	});
	const png = (await page.screenshot({ fullPage: true })).toString('base64');
	return page.evaluate(
		async ([boxes, png]) => {
			const image = new Image();
			image.src = 'data:image/png;base64,' + png;
			await image.decode();
			const canvas = document.createElement('canvas');
			canvas.width = image.width;
			canvas.height = image.height;
			const context = canvas.getContext('2d', { willReadFrequently: true })!;
			context.drawImage(image, 0, 0);
			const lin = (v: number) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
			const lum = (r: number, g: number, b: number) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
			const failures: string[] = [];
			const size = 12;
			for (const box of boxes) {
				const [r, g, b] = box.c.match(/[\d.]+/g)!.map(Number);
				const text = lum(r!, g!, b!);
				let worst = 99;
				for (let y = box.y; y < box.y + box.h - 4; y += size) {
					for (let x = box.x; x < box.x + box.w - 4; x += size) {
						const data = context.getImageData(x, y, size, size).data;
						const sum = [0, 0, 0];
						for (let k = 0; k < data.length; k += 4) for (let c = 0; c < 3; c++) sum[c]! += data[k + c]!;
						const back = lum(...(sum.map((v) => v / (data.length / 4)) as [number, number, number]));
						worst = Math.min(worst, (Math.max(text, back) + 0.05) / (Math.min(text, back) + 0.05));
					}
				}
				if (worst < box.need) failures.push(`${worst.toFixed(2)} (needs ${box.need}) ${box.t}`);
			}
			return failures;
		},
		[boxes, png] as const,
	);
}

for (const width of [1920, 1440, 1280, 1024, 768, 390, 320]) {
	test(`text contrast over the fields at ${width}px`, async ({ page }) => {
		await page.setViewportSize({ width, height: width < 768 ? 800 : 900 });
		await page.goto('/');
		await page.evaluate(() => document.fonts.ready);
		expect(await lowContrast(page)).toEqual([]);
	});
}
