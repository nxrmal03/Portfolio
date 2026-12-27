/**
 * The one motion entry. Scenes are set up under gsap.matchMedia(), which
 * reverts them cleanly when the screen size or motion setting changes. Without
 * this script the page is complete as written.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { draw, watchThreads } from './threads';
import * as daylight from './daylight';
import * as follow from './follow';
import * as header from './header';
import * as loandoc from './loandoc';
import * as opening from './opening';

declare global {
	interface Window {
		motionFailsafe?: number;
	}
}

gsap.registerPlugin(ScrollTrigger, SplitText);

const html = document.documentElement;
const clear = () => html.classList.remove('intro', 'opens', 'veiled');

async function start() {
	watchThreads();
	follow.init();
	await Promise.race([document.fonts.ready, new Promise((done) => setTimeout(done, 1500))]);
	draw();

	const first = document.querySelector<HTMLElement>('.opening')!;
	const toolkit = document.querySelector<HTMLElement>('.project-toolkit')!;
	const answer = document.querySelector<HTMLElement>('.project-loandoc')!;

	gsap.matchMedia().add(
		{
			motion: '(prefers-reduced-motion: no-preference)',
			still: '(prefers-reduced-motion: reduce)',
			desktop: '(min-width: 1024px) and (min-height: 560px)',
		},
		(context) => {
			const { motion, desktop } = context.conditions!;
			if (!motion) {
				clear();
				return;
			}
			html.classList.toggle('opens', desktop);
			ScrollTrigger.refresh();
			const cleanups = [opening.init(first), loandoc.init(answer)];
			if (desktop) cleanups.push(daylight.init(first, toolkit));
			return () => {
				cleanups.forEach((cleanup) => cleanup());
				html.classList.remove('opens', 'veiled');
			};
		},
	);
	header.init();
}

clearTimeout(window.motionFailsafe);
start().catch((error) => {
	clear();
	throw error;
});
