// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// Static site. Every route (/, /work, /work/[slug]) is prerendered at build time.
export default defineConfig({
  site: 'https://keerthivasanportfolio.vercel.app',
  trailingSlash: 'ignore',
  build: {
    // Small site: inlining CSS saves a render-blocking request on first load.
    inlineStylesheets: 'always',
  },
  devToolbar: { enabled: false },
  // Self-hosted fonts (OFL licensed, see src/assets/fonts). Astro generates the
  // @font-face rules, metric-matched fallbacks (less layout shift) and preload links.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Inter Tight',
      cssVariable: '--font-sans',
      // Hand-tuned, weight-specific fallback faces live in src/styles/global.css.
      // Astro's generated fallback uses one width for all weights, which makes
      // bold headings wrap differently until the web font arrives.
      fallbacks: ['Inter Tight Fallback', 'sans-serif'],
      optimizedFallbacks: false,
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/InterTight-latin-wght.woff2'],
            weight: '100 900',
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Caveat',
      cssVariable: '--font-hand',
      fallbacks: ['cursive'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/Caveat-latin-600.woff2'],
            weight: 600,
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Geist Mono',
      cssVariable: '--font-mono',
      fallbacks: ['monospace'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/GeistMono-latin-wght.woff2'],
            weight: '100 900',
            style: 'normal',
          },
        ],
      },
    },
  ],
});
