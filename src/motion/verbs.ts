/**
 * The five verbs: mark, trace, light, open, settle. Scenes only compose these.
 * Each returns a timeline that starts from the pending state and ends at the
 * page as written, so finishing it at once is always safe.
 */
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ease, t } from './tokens';

/** Draw a mark's underline left to right, one line after the next. */
export function mark(el: HTMLElement) {
	const host = el.closest<HTMLElement>('.scene')!;
	let bars: HTMLElement[] = [];
	const clear = () => {
		bars.forEach((bar) => bar.remove());
		bars = [];
	};
	el.classList.add('mk-pending');
	const timeline = gsap.timeline({
		paused: true,
		onComplete: () => {
			clear();
			el.classList.remove('mk-pending');
		},
	});
	// Measured when the drawing starts, after fonts and any resize.
	const state = { p: 0 };
	let widths: number[] = [];
	const lines = () => el.getClientRects().length;
	const total = t.mark + t.stagger * Math.max(0, lines() - 1);
	timeline.to(state, {
		p: 1,
		duration: total,
		ease: 'none',
		onStart: () => {
			const origin = host.getBoundingClientRect();
			const size = parseFloat(getComputedStyle(el).fontSize);
			bars = [...el.getClientRects()].map((rect) => {
				const bar = document.createElement('i');
				bar.className = 'mk-bar';
				bar.setAttribute('aria-hidden', 'true');
				Object.assign(bar.style, {
					left: `${rect.left - origin.left}px`,
					top: `${rect.top - origin.top + size * 1.3}px`,
					width: `${rect.width}px`,
					transform: 'scaleX(0)',
				});
				host.append(bar);
				return bar;
			});
			widths = bars.map((_, i) => (i * t.stagger) / total);
			el.style.color = getComputedStyle(el).getPropertyValue('--mark-text');
		},
		onUpdate: () => {
			const span = t.mark / total;
			bars.forEach((bar, i) => {
				const p = gsap.utils.clamp(0, 1, (state.p - widths[i]!) / span);
				bar.style.transform = `scaleX(${gsap.parseEase(ease.out)(p)})`;
			});
		},
	});
	timeline.eventCallback('onInterrupt', clear);
	return {
		timeline,
		revert: () => {
			timeline.kill();
			clear();
			el.classList.remove('mk-pending');
			el.style.removeProperty('color');
		},
	};
}

/** A thread travelling from its mark to its source. */
export function trace(path: SVGPathElement, duration = t.trace) {
	return gsap.fromTo(
		path,
		{ strokeDasharray: '1 1', strokeDashoffset: 1, visibility: 'hidden' },
		{
			strokeDashoffset: 0,
			visibility: 'visible',
			duration,
			ease: ease.inOut,
			onComplete: () => void gsap.set(path, { clearProps: 'all' }),
		},
	);
}

/** A glow rising. The gradient itself never changes: only opacity and transform. */
export function light(glow: Element, from = 0, duration = t.light) {
	return gsap.fromTo(
		glow,
		{ opacity: from, yPercent: 6 },
		{ opacity: 1, yPercent: 0, duration, clearProps: 'opacity,transform' },
	);
}

/** A window growing from a box to the whole element. `p` runs from 0 to 1. */
export function open(el: HTMLElement, from: DOMRect, p: number) {
	if (p >= 1) return void el.style.removeProperty('clip-path');
	const box = el.getBoundingClientRect();
	const k = gsap.parseEase(ease.inOut)(p);
	const width = document.documentElement.clientWidth;
	const top = Math.max(0, from.top - box.top) * (1 - k);
	const left = Math.max(0, from.left - box.left) * (1 - k);
	const right = Math.max(0, width - from.right) * (1 - k);
	const bottom = Math.max(0, box.bottom - from.bottom) * (1 - k);
	// Nothing shows until the scroll begins.
	el.style.clipPath = p <= 0 ? 'inset(50%)' : `inset(${top}px ${right}px ${bottom}px ${left}px)`;
}

/** Letters ease from tightly set to their final spacing. */
export function settle(el: HTMLElement, tighten = 0.012) {
	const split = SplitText.create(el, { type: 'chars', aria: 'none' });
	const size = parseFloat(getComputedStyle(el).fontSize);
	return gsap.fromTo(
		split.chars,
		{ x: (i: number) => -i * size * tighten },
		{ x: 0, duration: t.major, onComplete: () => split.revert() },
	);
}
