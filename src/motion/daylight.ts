/**
 * The first mark opens into the daylight of the Toolkit scene over 0.6 of a
 * screen, scrubbed by the scroll, and its words travel to that scene's rail.
 * Desktop only; narrower screens keep the hard edge between the two fields.
 */
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';
import { open } from './verbs';

interface Word {
	el: HTMLElement;
	from: Range;
	to: Range;
}

/** One range per word of a link's text. */
function words(el: Element) {
	const node = el.firstChild as Text;
	return [...node.data.matchAll(/\S+/g)].map((match) => {
		const range = document.createRange();
		range.setStart(node, match.index);
		range.setEnd(node, match.index + match[0].length);
		return range;
	});
}

export function init(opening: HTMLElement, day: HTMLElement): () => void {
	const source = opening.querySelector<HTMLElement>('a.mk[data-claim="react"]')!;
	const target = day.querySelector<HTMLElement>('[data-rail] a.mk')!;
	const rail = words(target);
	const copies: Word[] = words(source).map((from, i) => {
		const el = document.createElement('span');
		el.className = 'traveller';
		el.setAttribute('aria-hidden', 'true');
		el.textContent = from.toString();
		el.hidden = true;
		document.body.append(el);
		return { el, from, to: rail[i]! };
	});

	// Everything but the claim arrives as the words land, so they never cross it.
	const rest = day.querySelectorAll<HTMLElement>('.grid > :not([data-rail])');

	const render = (p: number) => {
		open(day, source.getClientRects()[0]!, p);
		const arrived = gsap.utils.clamp(0, 1, (p - 0.65) / 0.35);
		rest.forEach((el) => (el.style.opacity = arrived < 1 ? String(arrived) : ''));
		const travelling = p > 0 && p < 1;
		source.style.visibility = p > 0 ? 'hidden' : '';
		target.style.visibility = p < 1 ? 'hidden' : '';
		const size = parseFloat(getComputedStyle(source).fontSize);
		const scale = parseFloat(getComputedStyle(target).fontSize) / size;
		const k = gsap.parseEase('power3.inOut')(p);
		for (const { el, from, to } of copies) {
			el.hidden = !travelling;
			if (!travelling) continue;
			const a = from.getBoundingClientRect();
			const b = to.getBoundingClientRect();
			el.style.fontSize = `${size}px`;
			el.style.lineHeight = `${a.height}px`;
			// The window opens around the words, so they are on daylight at once.
			el.style.color = 'var(--ink)';
			// The travel is shared. A word that wraps in the rail drops to its line early,
			// so it never crosses its neighbour.
			const line = b.top - rail[0]!.getBoundingClientRect().top;
			const y =
				gsap.utils.interpolate(a.top, b.top - line, k) + line * Math.min(1, k * 5);
			el.style.transform = `translate(${gsap.utils.interpolate(a.left, b.left, k)}px, ${y}px) scale(${gsap.utils.interpolate(1, scale, k)})`;
		}
	};

	const trigger = ScrollTrigger.create({
		start: 0,
		// Fully open as the Toolkit reaches the top of the screen, 0.6 of a screen down.
		end: () => day.getBoundingClientRect().top + scrollY,
		onUpdate: (self) => render(self.progress),
		onRefresh: (self) => render(self.progress),
	});
	render(trigger.progress);
	document.documentElement.classList.remove('veiled');

	return () => {
		trigger.kill();
		copies.forEach(({ el }) => el.remove());
		day.style.removeProperty('clip-path');
		rest.forEach((el) => el.style.removeProperty('opacity'));
		source.style.removeProperty('visibility');
		target.style.removeProperty('visibility');
	};
}
