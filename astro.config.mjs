import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://KamelotDeveloper.github.io',
  base: '/cantera-nini-v2',
  vite: {
    plugins: [tailwindcss()],
  },
});
