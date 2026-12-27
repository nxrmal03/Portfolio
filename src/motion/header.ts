/**
 * Desktop header: fixed, coloured by the field under it, and out of the way
 * whenever it would sit on top of content or across a field edge.
 */
interface Box {
	left: number;
	right: number;
	top: number;
	bottom: number;
}

export function init() {
	const header = document.querySelector<HTMLElement>('.header')!;
	const wide = matchMedia('(min-width: 1024px)');
	const scenes = [...document.querySelectorAll<HTMLElement>('.scene')];
	let content: Box[] = [];
	let own: Box[] = [];
	let frame = 0;

	// Text and drawn objects, in page coordinates.
	const measure = () => {
		content = [];
		const add = (r: DOMRect) => {
			if (r.width && r.height)
				content.push({ left: r.left, right: r.right, top: r.top + scrollY, bottom: r.bottom + scrollY });
		};
		const walker = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
		const range = document.createRange();
		while (walker.nextNode()) {
			const parent = walker.currentNode.parentElement!;
			if (!walker.currentNode.textContent?.trim() || parent.closest('.sr-only, style')) continue;
			if (!parent.checkVisibility()) continue;
			range.selectNodeContents(walker.currentNode);
			[...range.getClientRects()].forEach(add);
		}
		document
			.querySelectorAll('main .control, main .page, main .chart, main .wave')
			.forEach((el) => add(el.getBoundingClientRect()));
		own = [...header.querySelectorAll('.name, .wide a')].map((el) => {
			const r = el.getBoundingClientRect();
			const offset = header.getBoundingClientRect().top;
			return { left: r.left, right: r.right, top: r.top - offset, bottom: r.bottom - offset };
		});
	};

	const update = () => {
		if (!wide.matches) return;
		const height = header.offsetHeight;
		// The field under the top and bottom of the header's text.
		const under = [height * 0.3, height * 0.7].map((y) => {
			const hit = scenes.filter((scene) => {
				const r = scene.getBoundingClientRect();
				// A scene still opening does not count until it is fully open.
				return r.top <= y && r.bottom > y && !scene.style.clipPath;
			});
			return hit[hit.length - 1];
		});
		const light = under[0]?.matches('.day, .dawn') ?? false;
		const split = light !== (under[1]?.matches('.day, .dawn') ?? false);
		const collides = own.some((o) =>
			content.some(
				(c) =>
					o.left < c.right && o.right > c.left && o.top + scrollY < c.bottom && o.bottom + scrollY > c.top,
			),
		);
		header.classList.toggle('on-light', light);
		header.classList.toggle('away', scrollY > 0 && (collides || split));
	};
	const schedule = () => {
		cancelAnimationFrame(frame);
		frame = requestAnimationFrame(update);
	};
	const refresh = () => {
		document.documentElement.classList.toggle('header-fixed', wide.matches);
		header.classList.remove('away', 'on-light');
		if (wide.matches) measure();
		schedule();
	};

	addEventListener('scroll', schedule, { passive: true });
	new ResizeObserver(refresh).observe(document.body);
	wide.addEventListener('change', refresh);
	document.addEventListener('change', refresh);
	refresh();
}
