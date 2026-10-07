// Servidor de produção: serve o site estático gerado pelo Astro (dist/).
import express from 'express';
import compression from 'compression';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, 'dist');
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

/** Hashes SHA-256 de todos os <script> inline do site, para a CSP sem 'unsafe-inline'. */
function hashesDeScriptsInline(dir) {
  const hashes = new Set();
  const visitar = (d) => {
    for (const n of readdirSync(d)) {
      const p = path.join(d, n);
      if (statSync(p).isDirectory()) visitar(p);
      else if (n.endsWith('.html')) {
        const html = readFileSync(p, 'utf8');
        for (const m of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) {
          if (m[1].trim()) hashes.add(`'sha256-${createHash('sha256').update(m[1], 'utf8').digest('base64')}'`);
        }
      }
    }
  };
  try {
    visitar(dir);
  } catch {
    /* dist ausente: CSP sem hashes */
  }
  return [...hashes];
}
const SCRIPT_HASHES = hashesDeScriptsInline(DIST);

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', true);
app.use(compression());

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), interest-cohort=()');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  res.setHeader(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      `script-src 'self' ${SCRIPT_HASHES.join(' ')}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self'",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
    ].join('; '),
  );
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
