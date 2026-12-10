import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwind from '@astrojs/tailwind';

const base = process.env.ASTRO_BASE || '/';

export default defineConfig({
  base,
  integrations: [
    starlight({
      title: 'Scheduled Actions Docs',
      description: 'Documentation for Scheduled Actions on Frappe Framework.',
      disable404Route: true,
      customCss: ['./src/styles/starlight.css'],
      sidebar: [
        {
          label: 'Documentation',
          autogenerate: { directory: 'docs' },
        },
      ],
    }),
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
