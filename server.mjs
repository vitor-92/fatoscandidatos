// Servidor de produção: serve o site estático gerado pelo Astro (dist/).
import express from 'express';
import compression from 'compression';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, 'dist');
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

// A CSP de cada página (script-src/style-src com hashes) é gerada no build pelo Astro como <meta>
// (astro.config.mjs → security.csp). O header só acrescenta o que <meta> não suporta.
const CSP_HEADER = "frame-ancestors 'none'";

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', true);
app.use(compression());

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), browsing-topics=()');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  res.setHeader('Content-Security-Policy', CSP_HEADER);
  next();
});

app.get('/healthz', (_req, res) => {
  res.type('text/plain').send('ok');
});

app.use(
  express.static(DIST, {
    extensions: ['html'],
    index: 'index.html',
    redirect: false,
    setHeaders(res, filePath) {
      if (filePath.includes(`${path.sep}_astro${path.sep}`)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
      } else {
        res.setHeader('Cache-Control', 'public, max-age=86400');
      }
    },
  }),
);

app.use((_req, res) => {
  res.status(404).sendFile(path.join(DIST, '404.html'), (err) => {
    if (err) res.status(404).type('text/plain').send('404 — página não encontrada');
  });
});

app.listen(PORT, HOST, () => {
  console.log(`Fatos Candidatos servindo ${DIST} em http://${HOST}:${PORT}`);
});
