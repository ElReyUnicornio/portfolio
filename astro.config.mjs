// @ts-check
import { defineConfig } from 'astro/config';

import preact from '@astrojs/preact';

import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  // Dominio usado en la URL canónica y en las etiquetas para compartir
  site: "https://www.alejandrosoto.site",
  build: {
    // Un solo CSS pequeño: en línea evita una petición que bloquea el render
    inlineStylesheets: "always",
  },
  // compat: permite los atributos SVG en camelCase y forwardRef
  integrations: [preact({ compat: true }), tailwind()],
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: false
    }
  }
});