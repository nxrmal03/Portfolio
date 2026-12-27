/**
 * LoanDoc AI, once, about 1.4s: the thread arrives, the claim is marked, the
 * search passes three passages and stops on one, the supporting line is marked
 * and the ember rises to full. A fast scroller gets the finished scene.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { light, mark, trace } from './verbs';

const FAST = 2200; // px per second

export function init(root: HTMLElement): () => void {
	// Leave the finished page if the scene is on screen or passed, or if the
	// browser may still be about to jump: a hash link, a reload, or Back.
	const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
	if (location.hash || entry?.type !== 'navigate' || root.getBoundingClientRect().top < window.innerHeight)
		return () => {};

	const q = <T extends Element>(selector: string) => root.querySelector<T>(selector);
	const marks = [q<HTMLElement>('[data-rail] a.mk')!, q<HTMLElement>('#loandoc-rag .mk')!].map(mark);
	const hits = [...root.querySelectorAll<HTMLElement>('i.hit')];
	const rows = [...root.querySelectorAll<HTMLElement>('.page i:not(.probe)')];
	const probe = q<HTMLElement>('.probe')!;
	const glow = q<HTMLElement>('.glow')!;
	const incoming = q<SVGPathElement>('path[data-key="claim"]');
	const search = q<SVGPathElement>('path[data-key="search"]');

	// Three candidate passages: the top one, the bottom one, then the answer.
	const passages = [rows.slice(0, 3), rows.slice(10, 13), hits];
	const at = (row: HTMLElement) => row.offsetTop + row.offsetHeight / 2;

	// Beside each other on wide screens: one sequence. Stacked: the lines and the
	// page each play as they come into view.
	const wide = matchMedia('(min-width: 1024px)').matches;
	const lines = gsap.timeline({ paused: true });
	const page = wide ? lines : gsap.timeline({ paused: true });
	const offset = wide ? 0 : -0.35;

	gsap.set(hits, { '--found': 0 });
	if (incoming) lines.add(trace(incoming, 0.35), 0);
	lines.add(marks[0]!.timeline.paused(false), 0.2);
	if (search) lines.add(trace(search, 0.65), 0.35);
	passages.forEach((passage, i) => {
		const start = 0.35 + offset + i * 0.2;
		page.set(probe, { y: () => at(passage[1]!), opacity: 1 }, start);
		page.fromTo(passage, { opacity: 0.45 }, { opacity: 1, duration: 0.18, immediateRender: false }, start);
	});
	page.to(hits, { '--found': 1, duration: 0.3, stagger: 0.07 }, 0.85 + offset);
	page.set(probe, { opacity: 0 }, 1 + offset);
	lines.add(marks[1]!.timeline.paused(false), wide ? 0.9 : 0.55);
	page.add(light(glow, 0.25, 0.6), 0.8 + offset);

	// The pending state, set while the scene is still below the screen.
	gsap.set(glow, { opacity: 0.25 });
	gsap.set([incoming, search].filter(Boolean), { visibility: 'hidden' });

	/** Play when `el` is well inside the screen; finish at once for a fast scroller. */
	const watch = (el: Element, start: string, timeline: gsap.core.Timeline) => {
		const finish = () => void timeline.progress(1);
		const trigger = ScrollTrigger.create({
			trigger: el,
			start,
			end: 'bottom top',
			onEnter: (self) => {
				const deep = el.getBoundingClientRect().top < window.innerHeight * 0.3;
				if (deep || Math.abs(self.getVelocity()) > FAST) finish();
				else timeline.play();
			},
			onUpdate: (self) => {
				if (Math.abs(self.getVelocity()) > FAST) finish();
			},
			onLeave: finish,
			onEnterBack: finish,
		});
		addEventListener('resize', finish);
		return () => {
			removeEventListener('resize', finish);
			trigger.kill();
			timeline.progress(1).kill();
		};
	};
	// The highlighted passage sets the moment, so the search is never played off screen.
	const stops = wide
		? [watch(hits[1]!, 'top 88%', lines)]
		: [watch(root.querySelector('[data-rail]')!, 'top 70%', lines), watch(hits[1]!, 'top 80%', page)];

	return () => {
		stops.forEach((stop) => stop());
		marks.forEach((m) => m.revert());
		gsap.set([glow, probe, ...rows, ...[incoming, search].filter(Boolean)], { clearProps: 'all' });
		hits.forEach((hit) => hit.style.removeProperty('--found'));
	};
}
