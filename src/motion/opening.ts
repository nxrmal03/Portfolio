/** The opening, about 1.6s, once a session. Any input completes it. */
import { gsap } from 'gsap';
import { light, mark, settle, trace } from './verbs';

export function init(root: HTMLElement): () => void {
	const html = document.documentElement;
	if (!html.classList.contains('intro')) return () => {};

	const marks = [...root.querySelectorAll<HTMLElement>('a.mk')].map(mark);
	const thread = root.querySelector<SVGPathElement>('path[data-key="leave"]');
	const timeline = gsap.timeline();

	timeline.add(settle(root.querySelector<HTMLElement>('.fit > span')!), 0);
	marks.forEach((m, i) => timeline.add(m.timeline.paused(false), 0.5 + i * 0.19));
	timeline.add(light(root.querySelector('.glow')!, 0, 0.9), 0.7);
	if (thread) timeline.add(trace(thread, 0.4), 1.2);
	html.classList.remove('intro');

	try {
		sessionStorage.setItem('intro', 'seen');
	} catch {
		// Private mode: it simply plays again.
	}

	const events = ['wheel', 'touchstart', 'keydown', 'pointerdown', 'scroll'] as const;
	const finish = () => timeline.progress(1);
	events.forEach((name) => addEventListener(name, finish, { passive: true, once: true }));
	addEventListener('resize', finish, { once: true });

	return () => {
		events.forEach((name) => removeEventListener(name, finish));
		removeEventListener('resize', finish);
		timeline.progress(1).kill();
		marks.forEach((m) => m.revert());
	};
}
