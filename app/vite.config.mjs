import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Backend API prefixes (see server/src/index.js) — proxied to the Express
// server during development so the app can use same-origin relative URLs.
const API_PATHS = [
	'/auth',
	'/patient',
	'/dossier',
	'/attachment',
	'/reception',
	'/storage',
	'/report',
	'/static',
];

export default defineConfig({
	// Relative asset paths so the build can be served from any path
	// (replaces CRA's "homepage": ".").
	base: './',
	plugins: [react()],
	server: {
		host: true,
		port: 3000,
		allowedHosts: true,
		proxy: Object.fromEntries(
			API_PATHS.map((p) => [
				p,
				{ target: 'http://127.0.0.1:4000', changeOrigin: true },
			]),
		),
	},
	preview: {
		host: true,
		port: 3000,
		allowedHosts: true,
		proxy: Object.fromEntries(
			API_PATHS.map((p) => [
				p,
				{ target: 'http://127.0.0.1:4000', changeOrigin: true },
			]),
		),
	},
	test: {
		environment: 'jsdom',
		setupFiles: './src/setupTests.js',
		globals: true,
		// Live-backend integration tests need headroom: the first query
		// after Prisma's pool warms up takes ~2s.
		testTimeout: 30000,
		hookTimeout: 30000,
	},
});
