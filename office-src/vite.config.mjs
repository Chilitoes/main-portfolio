// Bot Office front end, served at alstonshi.com/office/. Built by `npm run build` at the repo
// root into ./office (git-ignored); the deploy workflow mirrors it to DreamHost.
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
// The status API on the homelab, behind Tailscale Funnel. Override only for local development.
const API = process.env.VITE_OFFICE_API || 'https://alston-b550mh.tail8c7cb3.ts.net/office-api';

export default {
  root,
  base: '/office/',
  publicDir: false,
  define: { __OFFICE_API__: JSON.stringify(API) },
  plugins: [{
    name: 'office-csp',
    transformIndexHtml: (html) => html.replace('__OFFICE_API_ORIGIN__', new URL(API).origin),
  }],
  build: {
    outDir: fileURLToPath(new URL('../office', import.meta.url)),
    emptyOutDir: true,
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 2000,
  },
};
