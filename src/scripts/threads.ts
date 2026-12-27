/**
 * Draws the static threads: a line with square turns between two real elements.
 * One measuring pass per scene, repeated on resize, font load and selection.
 * The page reads fully without it. Motion is added in milestone 2.
 */
const NS = 'http://www.w3.org/2000/svg';

interface Box {
	l: number;
	r: number;
	t: number;
	b: number;
	m: number;
}

const relative = (rect: DOMRect, origin: DOMRect): Box => ({
	l: rect.left - origin.left,
	r: rect.right - origin.left,
	t: rect.top - origin.top,
	b: rect.bottom - origin.top,
	m: (rect.top + rect.bottom) / 2 - origin.top,
});

/** The line of a wrapped mark that starts at its text's left edge, so the thread never crosses words. */
function leadingRect(mark: Element, text: Element) {
	const left = text.getBoundingClientRect().left;
	return [...mark.getClientRects()].reverse().find((r) => r.left - left < 8);
}

function paths(scene: HTMLElement): string[] {
	const origin = scene.getBoundingClientRect();
	const wide = window.innerWidth >= 1024;
	const phone = window.innerWidth < 768;
	const margin = parseFloat(getComputedStyle(scene.querySelector('.grid')!).paddingLeft);
	const find = (selector: string) => scene.querySelector<HTMLElement>(selector);
	const out: string[] = [];

	if (scene.dataset.threads === 'opening') {
		const text = find('[data-thread-text]')!;
		const marks = text.querySelectorAll('a.mk');
		const rect = leadingRect(marks[marks.length - 1]!, text);
		if (rect) {
			const a = relative(rect, origin);
			const x = phone ? 9 : wide ? a.l - 96 : margin / 2;
			out.push(`M${a.l - (phone ? 3 : 8)} ${a.m}H${x}V${origin.height}`);
		}
	}

	if (scene.dataset.threads === 'loandoc') {
		const rail = find('[data-rail]')!;
		const rect = leadingRect(rail.querySelector('a.mk')!, rail);
		if (rect) {
			const a = relative(rect, origin);
			const x = phone ? 9 : margin * 0.64;
			out.push(`M${x} 0V${a.m}H${a.l - 6}`);
		}
		const hit = find('[data-hit]');
		if (wide && hit) {
			const claim = relative(rail.getBoundingClientRect(), origin);
			const plate = relative(find('figure')!.getBoundingClientRect(), origin);
			const b = relative(hit.getBoundingClientRect(), origin);
			const lines = relative(find('.bullets')!.getBoundingClientRect(), origin);
			const x = claim.l + 28;
			const floor = lines.b + 80;
			out.push(`M${x} ${claim.b + 4}V${floor}H${plate.l - 34}V${b.m}H${b.l}`);
		}
	}

	if (scene.dataset.threads === 'index' && wide) {
		const chosen = find('input:checked + span');
		const titles = [...scene.querySelectorAll('[data-source]')].filter((el) => el.getClientRects().length);
		if (chosen && titles.length) {
			const a = relative(chosen.getBoundingClientRect(), origin);
			const boxes = titles.map((el) => relative(el.getClientRects()[0]!, origin));
			const column = relative(find('.evidence')!.getBoundingClientRect(), origin).l;
			const trunk = column - 56;
			for (const b of boxes) out.push(`M${a.r} ${a.m}H${trunk}V${b.m}H${column - 14}`);
		}
	}
	return out;
}

function draw() {
	for (const scene of document.querySelectorAll<HTMLElement>('[data-threads]')) {
		const svg = scene.querySelector(':scope > .threads');
		if (!svg) continue;
		svg.replaceChildren(
			...paths(scene).map((d) => {
				const path = document.createElementNS(NS, 'path');
				path.setAttribute('d', d);
				return path;
			}),
		);
	}
}

let frame = 0;
const schedule = () => {
	cancelAnimationFrame(frame);
	frame = requestAnimationFrame(draw);
};

const observer = new ResizeObserver(schedule);
document.querySelectorAll('[data-threads]').forEach((scene) => observer.observe(scene));
document.fonts.ready.then(schedule);
document.addEventListener('change', schedule);
