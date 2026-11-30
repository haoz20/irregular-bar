// @ts-check
import { defineConfig } from 'astro/config';

import preact from '@astrojs/preact';

// https://astro.build/config
export default defineConfig({
  // TODO: replace with the deployed site's URL
  site: 'https://example.com',

  integrations: [preact()],
});