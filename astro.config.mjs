// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
	// The Vercel address, until a custom domain is confirmed.
	site: 'https://nxrmal-portfolio.vercel.app',
	// Marks sit inside sentences, so keep the whitespace between inline elements.
	compressHTML: true,
	integrations: [sitemap()],
});
