// @ts-check
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Astro fingerprints the scripts it bundles, but not hand-written inline ones. Every file in
// src/scripts/inline/ is placed in a page as an inline script, so each is fingerprinted here
// and the content security policy stays in step when one of them is edited.
const inlineScripts = new URL('./src/scripts/inline/', import.meta.url);
const inlineScriptHashes = readdirSync(inlineScripts)
  .filter((file) => file.endsWith('.js'))
  .map((file) => {
    const hash = createHash('sha256').update(readFileSync(new URL(file, inlineScripts))).digest('base64');
    return /** @type {const} */ (`sha256-${hash}`);
  });

// https://astro.build/config
export default defineConfig({
  site: 'https://kavalirlabs.com',
  integrations: [sitemap()],
  security: {
    // Content security policy: the browser only loads scripts, styles and other files from the
    // places listed here, and only sends data to them. A new outside service has to be added
    // here or the browser will block it. Test with `npm run build` and `npm run preview`; the
    // policy is not applied by `npm run dev`.
    //
    // The Google entries follow Google's lists for Google Analytics without advertising
    // features and for Tag Assistant preview mode:
    // https://developers.google.com/tag-platform/security/guides/csp
    csp: {
      directives: [
        "default-src 'self'",
        // Google Analytics, then the Tag Assistant badge. `data:` is an image written out inside
        // a stylesheet or page instead of fetched from an address; the badge's logo is one.
        "img-src 'self' data: https://www.googletagmanager.com https://*.google-analytics.com https://ssl.gstatic.com https://www.gstatic.com",
        // The site's fonts are its own files. The rest is the Tag Assistant badge.
        "font-src 'self' https://fonts.gstatic.com data:",
        // Formspree receives the contact form. The rest is Google Analytics.
        "connect-src 'self' https://formspree.io https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com",
        // The contact form posts straight to Formspree when JavaScript is off.
        "form-action 'self' https://formspree.io",
        "object-src 'none'",
        "base-uri 'self'",
      ],
      scriptDirective: {
        // Google Tag Manager, then Tag Assistant preview mode.
        resources: ["'self'", 'https://www.googletagmanager.com', 'https://tagmanager.google.com'],
        hashes: inlineScriptHashes,
      },
      styleDirective: {
        resources: [
          // Stylesheets: the site's own, then the Tag Assistant badge.
          { resource: "'self'", kind: 'element' },
          { resource: 'https://www.googletagmanager.com', kind: 'element' },
          { resource: 'https://tagmanager.google.com', kind: 'element' },
          { resource: 'https://fonts.googleapis.com', kind: 'element' },
          // style="" attributes, which the scroll-reveal delays on the home page use.
          { resource: "'unsafe-inline'", kind: 'attribute' },
        ],
      },
    },
  },
  markdown: {
    // The default highlighter makes Astro warn on every build once the policy is on. No article
    // contains a code block; one added later would be shown without colours.
    syntaxHighlight: false,
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: [
        {
          // @formspree/ajax's "browser" field points at its script-tag build, which has
          // no exports, so `import { initForm }` fails. Use its ES module build instead.
          find: /^@formspree\/ajax$/,
          replacement: '@formspree/ajax/dist/index.mjs',
        },
      ],
    },
  },
});
