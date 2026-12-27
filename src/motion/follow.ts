/**
 * Following a mark: scroll to its source, mark the line there, and move focus
 * with it. Browser Back returns to the claim, focus included.
 */
import { gsap } from 'gsap';
import { mark } from './verbs';

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function init() {
	let tween: gsap.core.Tween | undefined;
	const stop = () => tween?.kill();
	['wheel', 'touchstart', 'pointerdown'].forEach((name) => addEventListener(name, stop, { passive: true }));

	document.addEventListener('click', (event) => {
		const link = (event.target as Element).closest<HTMLAnchorElement>('a.mk[href^="#"]');
		if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		const line = document.getElementById(link.hash.slice(1));
		if (!line) return;
		event.preventDefault();
		stop();

		link.id ||= `claim-${[...document.querySelectorAll('a.mk')].indexOf(link)}`;
		history.replaceState({ claim: link.id }, '');
		history.pushState(null, '', link.hash);

		const margin = parseFloat(getComputedStyle(line).scrollMarginTop) || 0;
		const to = Math.max(0, line.getBoundingClientRect().top + scrollY - margin);
		const arrive = () => {
			line.tabIndex = -1;
			line.focus({ preventScroll: true });
			const found = line.querySelector<HTMLElement>('.mk');
			if (found && !still()) mark(found).timeline.play();
		};
		const jump = (y: number) => window.scrollTo({ top: y, behavior: 'instant' });
		if (still()) {
			jump(to);
			arrive();
			return;
		}
		const state = { y: scrollY };
		const screens = Math.abs(to - scrollY) / innerHeight;
		tween = gsap.to(state, {
			y: to,
			duration: Math.min(1.1, 0.5 + 0.08 * screens),
			ease: 'power3.inOut',
			onUpdate: () => jump(state.y),
			onComplete: arrive,
		});
	});

	addEventListener('popstate', (event) => {
		stop();
		const id = (event.state as { claim?: string } | null)?.claim;
		// After the browser has restored the scroll position.
		if (id) requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }));
	});
}
