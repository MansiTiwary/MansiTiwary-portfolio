import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { vantaPortfolio } from './vanta-portfolio.js';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/MansiTiwary-portfolio/' : '/',
  build: { outDir: 'dist' },
  plugins: [vantaPortfolio()],
  esbuild: { jsx: 'automatic' },
  resolve: {
    alias: [
      { find: /^@designcodeio\/threeui$/, replacement: fileURLToPath(new URL('./src/shaders/aura-weekly-november-2026/VantaRiftLandingPage.tsx', import.meta.url)) },
      { find: /^@designcodeio\/threeui\/style\.css$/, replacement: fileURLToPath(new URL('./src/shaders/threeui.css', import.meta.url)) },
    ],
  },
}));

