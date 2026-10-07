/**
 * Verifica que todas as rotas respondem 200 e que uma rota inexistente responde 404 com página.
 * Requer o servidor de produção rodando. Uso: npm run check:routes [-- --base http://localhost:5055]
 */
import { ROTAS } from './rotas';

const i = process.argv.indexOf('--base');
const BASE = i >= 0 ? process.argv[i + 1]! : 'http://localhost:5055';
let erros = 0;
for (const r of [...ROTAS, '/healthz', '/sitemap-index.xml', '/robots.txt', '/og/default.png']) {
  const res = await fetch(BASE + r);
  const ok = res.status === 200;
  if (!ok) erros++;
  console.log(`${ok ? 'ok ' : 'ERRO'} ${res.status} ${r}`);
}
const nf = await fetch(BASE + '/pagina-que-nao-existe');
const corpo = await nf.text();
const ok404 = nf.status === 404 && corpo.includes('Página não encontrada');
if (!ok404) erros++;
console.log(`${ok404 ? 'ok ' : 'ERRO'} ${nf.status} /pagina-que-nao-existe (404 com página)`);
process.exit(erros ? 1 : 0);
