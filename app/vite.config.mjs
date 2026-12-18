import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
	// Relative asset paths so the build can be served from any path
	// (replaces CRA's "homepage": ".").
	base: './',
	plugins: [react()],
	server: {
		host: true,
		port: 3000,
		allowedHosts: true,
	},
	preview: {
		host: true,
		port: 3000,
		allowedHosts: true,
	},
	test: {
		environment: 'jsdom',
		setupFiles: './src/setupTests.js',
		globals: true,
	},
});
