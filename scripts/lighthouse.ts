/**
 * Roda o Lighthouse (mobile) em todas as rotas e grava docs/LIGHTHOUSE.md.
 * Requer o servidor de produção rodando. Uso: npm run lighthouse [-- --base http://localhost:5055 --rotas /,/lula]
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROTAS } from './rotas';

const arg = (n: string) => {
  const i = process.argv.indexOf(`--${n}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const BASE = arg('base') ?? 'http://localhost:5055';
const rotas = arg('rotas')?.split(',') ?? ROTAS;
const ROOT = join(import.meta.dirname, '..');
const OUT = join(ROOT, 'qa', 'lighthouse');
mkdirSync(OUT, { recursive: true });
const METAS = { performance: 85, accessibility: 95, 'best-practices': 95, seo: 95 } as const;
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => existsSync(p));
const bin = join(ROOT, 'node_modules', 'lighthouse', 'cli', 'index.js');

const linhas: { rota: string; s: Record<string, number>; falhas: string[] }[] = [];
for (const rota of rotas) {
  const nome = rota === '/' ? 'home' : rota.slice(1);
  const out = join(OUT, `${nome}.json`);
  try {
    execFileSync(
      process.execPath,
      [bin, BASE + rota, '--quiet', '--form-factor=mobile', '--only-categories=performance,accessibility,best-practices,seo', '--output=json', `--output-path=${out}`, '--chrome-flags=--headless=new --no-sandbox'],
      { stdio: 'inherit', env: { ...process.env, ...(chrome ? { CHROME_PATH: chrome } : {}) }, timeout: 180000 },
    );
  } catch (e) {
    console.error(`FALHA ${rota}: ${(e as Error).message}`);
    continue;
  }
  const j = JSON.parse(readFileSync(out, 'utf8'));
  const s = Object.fromEntries(Object.entries(j.categories).map(([k, v]) => [k, Math.round(((v as { score: number }).score ?? 0) * 100)]));
  const falhas = Object.values(j.audits as Record<string, { score: number | null; title: string; scoreDisplayMode: string }>)
    .filter((a) => a.score !== null && a.score < 0.9 && ['binary', 'numeric', 'metricSavings'].includes(a.scoreDisplayMode))
    .map((a) => a.title)
    .slice(0, 8);
  linhas.push({ rota, s, falhas });
  console.log(`${rota.padEnd(20)} perf ${s.performance} · a11y ${s.accessibility} · bp ${s['best-practices']} · seo ${s.seo}`);
}
const passa = (l: (typeof linhas)[number]) => (Object.keys(METAS) as (keyof typeof METAS)[]).every((k) => (l.s[k] ?? 0) >= METAS[k]);
const md = [
  '# Lighthouse (mobile)',
  '',
  `Executado em ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC contra ${BASE}. Metas: desempenho ≥ 85, acessibilidade ≥ 95, boas práticas ≥ 95, SEO ≥ 95.`,
  '',
  '| Rota | Desempenho | Acessibilidade | Boas práticas | SEO | Metas |',
  '|---|---|---|---|---|---|',
  ...linhas.map((l) => `| ${l.rota} | ${l.s.performance} | ${l.s.accessibility} | ${l.s['best-practices']} | ${l.s.seo} | ${passa(l) ? 'ok' : 'abaixo'} |`),
  '',
  '## Auditorias abaixo de 0,9 por rota',
  '',
  ...linhas.filter((l) => l.falhas.length).map((l) => `- ${l.rota}: ${l.falhas.join('; ')}`),
];
writeFileSync(join(ROOT, 'docs', 'LIGHTHOUSE.md'), md.join('\n') + '\n', 'utf8');
process.exit(linhas.length === rotas.length && linhas.every(passa) ? 0 : 1);
