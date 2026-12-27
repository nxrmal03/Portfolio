/**
 * All page content. A claim or skill points at source lines by id, and the build
 * fails if a line or a quoted term does not exist: no support, no mark.
 */

export interface Line {
	id: string;
	text: string;
	/** Part of the line that carries the underline. */
	mark?: string;
}

export interface Project {
	id: string;
	title: string;
	/** Display title split into a light part and a bold part. */
	display: { light: string; bold: string; stacked?: boolean };
	date: string;
	stack: string[];
	url?: string;
	bullets: Line[];
	claim: ClaimId;
}

export interface Role {
	id: string;
	company: string;
	display: { bold: string; light: string };
	title: string;
	dates: string;
	place: string;
	bullets: Line[];
}

export const identity = {
	name: 'Nirmal Ayyappan V',
	firstName: 'Nirmal',
	greeting: "Hey, I'm",
	jobTitle: 'Full-Stack Developer',
	badge: 'Full-Stack Developer · Generative AI',
	description:
		'Personal site of Nirmal Ayyappan V — full-stack developer building production-ready products and generative AI workflows.',
	title: 'Nirmal Ayyappan V | Full-Stack Developer',
	email: 'nirmalayyappanofficial@gmail.com',
	github: { url: 'https://github.com/nxrmal03', handle: 'nxrmal03' },
	linkedin: { url: 'https://www.linkedin.com/in/nirmal-ayyappan-v-39504024a/', handle: 'nirmal-ayyappan-v' },
};

export const nav = [
	{ href: '#projects', label: 'Projects' },
	{ href: '#work', label: 'Work' },
	{ href: '#about', label: 'About' },
	{ href: '#connect', label: 'Connect' },
];

export type ClaimId = 'react' | 'fastapi' | 'genai' | 'interactive' | 'wcag' | 'performance' | 'patterns';

export const projects: Project[] = [
	{
		id: 'toolkit',
		title: 'Design System UI Toolkit',
		display: { light: 'Design System', bold: 'UI Toolkit', stacked: true },
		date: 'Jan 2026',
		stack: ['ReactJS', 'CSS3', 'Figma'],
		url: 'https://github.com/nxrmal03/Design-System-UI-Toolkit',
		claim: 'react',
		bullets: [
			{
				id: 'toolkit-library',
				text: 'Reusable component library following design language system principles — tokens, patterns, and documentation for consistent UI.',
			},
			{ id: 'toolkit-a11y', text: 'Accessible (WCAG) components with optimized rendering performance.' },
			{
				id: 'toolkit-prototypes',
				text: 'High-fidelity prototypes translating design intent into functional UI.',
				mark: 'High-fidelity prototypes translating design intent into functional UI.',
			},
		],
	},
	{
		id: 'loandoc',
		title: 'LoanDoc AI',
		display: { light: 'LoanDoc', bold: 'AI' },
		date: 'Nov 2025',
		stack: ['ReactJS', 'FastAPI', 'LangChain', 'LangGraph', 'Vector DB'],
		claim: 'genai',
		bullets: [
			{ id: 'loandoc-ui', text: 'AI-powered document assistant with modular React UI + FastAPI backend.' },
			{
				id: 'loandoc-rag',
				text: 'RAG retrieval + agentic reasoning for source-linked query responses.',
				mark: 'RAG retrieval + agentic reasoning for source-linked query responses.',
			},
			{
				id: 'loandoc-search',
				text: 'Interactive workflows integrating vector search APIs for clearer, faster resolution.',
			},
		],
	},
	{
		id: 'calculator',
		title: 'Investment-Returns-Calculator',
		display: { light: 'Investment', bold: 'Returns Calculator', stacked: true },
		date: 'Dec 2025',
		stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Recharts'],
		// The demo sits behind a sign-in (HTTP 404 signed out). Remove if it stays that way.
		url: 'https://investment-returns-calculator.vercel.app/',
		claim: 'react',
		bullets: [
			{
				id: 'calc-modes',
				text: 'Responsive investment returns calculator with Lump Sum + SIP (monthly contribution) modes.',
			},
			{ id: 'calc-input', text: 'Real-time updates, input validation, friendly error states, and INR (₹) formatting.' },
			{ id: 'calc-chart', text: 'Pie chart visualization (Invested vs Returns) built with Recharts.' },
		],
	},
	{
		id: 'speech',
		title: 'Speech-to-Sign Translation System',
		display: { light: 'Speech-to-Sign', bold: 'Translation System', stacked: true },
		date: 'Mar 2025',
		stack: ['Python', 'Streamlit', 'Whisper API'],
		url: 'https://github.com/nxrmal03/Speech-to-Sign-Conversion',
		claim: 'performance',
		bullets: [
			{
				id: 'speech-realtime',
				text: 'Real-time app processing audio via Whisper API and rendering synchronized sign animations.',
			},
			{
				id: 'speech-iterate',
				text: 'Iterated on UI rendering and performance to meet latency and accuracy requirements.',
				mark: 'Iterated on UI rendering and performance',
			},
		],
	},
];

export const roles: Role[] = [
	{
		id: 'hashedin',
		company: 'HashedIn by Deloitte',
		display: { bold: 'HashedIn', light: 'by Deloitte' },
		title: 'Software Engineering Intern',
		dates: 'Oct 2025 — Nov 2025',
		place: 'Bangalore, India',
		bullets: [
			{
				id: 'hashedin-react',
				text: 'Built production-ready ReactJS front-end modules with reusable component architecture in agile sprints.',
				mark: 'ReactJS front-end modules',
			},
			{
				id: 'hashedin-fastapi',
				text: 'Prototyped AI-driven UI patterns integrating FastAPI backends with LLM agent workflows.',
				mark: 'FastAPI backends',
			},
			{
				id: 'hashedin-testing',
				text: 'Implemented testing + CI/CD and documented accessibility decisions and non-conformances.',
				mark: 'documented accessibility decisions',
			},
		],
	},
	{
		id: 'vectra',
		company: 'Vectra Technosoft Pvt. Ltd.',
		display: { bold: 'Vectra', light: 'Technosoft Pvt. Ltd.' },
		title: 'Software Intern',
		dates: 'May 2023',
		place: 'Chennai, India',
		bullets: [
			{ id: 'vectra-linux', text: 'Administered Linux environments and scripted deployment automation.' },
			{ id: 'vectra-tooling', text: 'Contributed internal tooling that reduced manual configuration overhead.' },
		],
	},
];

export interface Claim {
	words: string;
	/** Source line ids. The first is where the mark leads. */
	lines: string[];
}

export const claims: Record<ClaimId, Claim> = {
	react: {
		words: 'pixel-perfect React interfaces',
		lines: ['toolkit-prototypes', 'calc-modes', 'hashedin-react'],
	},
	fastapi: { words: 'FastAPI backends', lines: ['hashedin-fastapi', 'loandoc-ui'] },
	genai: { words: 'generative AI workflows (RAG + agentic reasoning)', lines: ['loandoc-rag'] },
	interactive: { words: 'source-linked, interactive experiences', lines: ['loandoc-rag'] },
	wcag: { words: 'accessible interfaces (WCAG)', lines: ['toolkit-a11y', 'hashedin-testing'] },
	performance: { words: 'performance', lines: ['speech-iterate', 'toolkit-a11y'] },
	patterns: { words: 'reusable UI patterns', lines: ['toolkit-library', 'hashedin-react'] },
};

/** The introduction and About copy, with claims in place of the marked words. */
export type Rich = (string | { claim: ClaimId })[];

export const intro: Rich = [
	'Full-stack developer who builds things that ship — from ',
	{ claim: 'react' },
	' to ',
	{ claim: 'fastapi' },
	' and ',
	{ claim: 'genai' },
	' that speed up real user tasks.',
];

export const about: Rich[] = [
	[
		'I build full-stack web products with a strong UI foundation (React, Next.js, design systems) and practical back-end depth (FastAPI/Node, REST APIs, databases). Lately I\u2019ve been focused on generative AI and agentic UI—using LangChain, LangGraph, and RAG pipelines to create ',
		{ claim: 'interactive' },
		'.',
	],
	[
		'I care about pixel-perfect, ',
		{ claim: 'wcag' },
		', ',
		{ claim: 'performance' },
		', and ',
		{ claim: 'patterns' },
		'. Based in Chennai, India.',
	],
];

/** Stack lists are sources too: some skills are named only there. */
export const stackLineId = (projectId: string) => `${projectId}-stack`;

export interface Source {
	id: string;
	title: string;
	lines: Line[];
}

export const sources: Source[] = [
	...projects.map((p) => ({
		id: p.id,
		title: p.title,
		lines: [{ id: stackLineId(p.id), text: p.stack.join(', ') }, ...p.bullets],
	})),
	...roles.map((r) => ({ id: r.id, title: r.company, lines: r.bullets })),
];

export interface Evidence {
	line: string;
	/** Words in that line that name the skill. */
	term: string;
}

export interface Skill {
	name: string;
	evidence: Evidence[];
}

const e = (line: string, term: string): Evidence => ({ line, term });

export const skills: Skill[] = [
	{
		name: 'ReactJS',
		evidence: [e('hashedin-react', 'ReactJS'), e('toolkit-stack', 'ReactJS'), e('loandoc-stack', 'ReactJS')],
	},
	{ name: 'Next.js', evidence: [e('calculator-stack', 'Next.js')] },
	{ name: 'CSS3', evidence: [e('toolkit-stack', 'CSS3')] },
	{ name: 'Responsive UI', evidence: [e('calc-modes', 'Responsive')] },
	{
		name: 'Accessibility (WCAG)',
		evidence: [e('toolkit-a11y', 'Accessible (WCAG)'), e('hashedin-testing', 'accessibility decisions')],
	},
	{
		name: 'Performance Optimization',
		evidence: [e('toolkit-a11y', 'optimized rendering performance'), e('speech-iterate', 'performance')],
	},
	{ name: 'Figma', evidence: [e('toolkit-stack', 'Figma')] },
	{ name: 'Design Systems', evidence: [e('toolkit-library', 'design language system')] },
	{ name: 'Design Tokens', evidence: [e('toolkit-library', 'tokens')] },
	{ name: 'LangChain', evidence: [e('loandoc-stack', 'LangChain')] },
	{ name: 'LangGraph', evidence: [e('loandoc-stack', 'LangGraph')] },
	{ name: 'RAG Pipelines', evidence: [e('loandoc-rag', 'RAG retrieval')] },
	{ name: 'FastAPI', evidence: [e('loandoc-ui', 'FastAPI'), e('hashedin-fastapi', 'FastAPI')] },
];

/** Skills with no supporting line yet. They stay on the page as plain text. */
export const otherSkills = [
	'JavaScript (ES6+)',
	'HTML5',
	'Node.js',
	'REST APIs',
	'MongoDB',
	'PostgreSQL',
	'Docker',
	'Git',
];

export function findLine(id: string): { source: Source; line: Line } {
	for (const source of sources) {
		const line = source.lines.find((l) => l.id === id);
		if (line) return { source, line };
	}
	throw new Error(`Content error: no source line "${id}"`);
}

/** Split a line around a quoted term, failing if the line does not contain it. */
export function splitAt(text: string, term: string): [string, string, string] {
	const at = text.indexOf(term);
	if (at < 0) throw new Error(`Content error: "${term}" is not in "${text}"`);
	return [text.slice(0, at), term, text.slice(at + term.length)];
}

// Checked at build time, when the page imports this module.
for (const claim of Object.values(claims)) claim.lines.forEach(findLine);
for (const skill of skills) for (const ev of skill.evidence) splitAt(findLine(ev.line).line.text, ev.term);
for (const source of sources) for (const l of source.lines) if (l.mark) splitAt(l.text, l.mark);
