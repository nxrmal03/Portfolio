import { gsap } from 'gsap';

/** Durations from tokens.css, in seconds. Eases from ANIMATIONS.md section 2. */
const seconds = (name: string) => {
	const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
	// The build may rewrite 420ms as .42s.
	return parseFloat(value) / (value.endsWith('ms') ? 1000 : 1);
};

export const t = {
	get mark() {
		return seconds('--t-mark');
	},
	get light() {
		return seconds('--t-light');
	},
	get trace() {
		return seconds('--t-trace');
	},
	get major() {
		return seconds('--t-major');
	},
	get stagger() {
		return seconds('--stagger');
	},
};

export const ease = { out: 'expo.out', inOut: 'power3.inOut' } as const;

gsap.defaults({ ease: ease.out });
