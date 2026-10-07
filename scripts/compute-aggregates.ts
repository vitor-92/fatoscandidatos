/**
 * Calcula as somatórias de valores dos casos jurídicos por candidato, escopo e tipo
 * e grava docs/AGREGADOS.md (auditoria). O site calcula o mesmo no build via src/lib/agregados.ts.
 * Uso: npm run aggregates
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { agregar, ORDEM_ESCOPOS, ORDEM_TIPOS } from '../src/lib/agregados';
import { CasoJuridico, SerieIndicador } from '../src/lib/schemas';
import { ROTULO_ESCOPO, ROTULO_TIPO_VALOR, NOME_CANDIDATO, reais } from '../src/lib/format';
import { z } from 'zod';

const ROOT = join(import.meta.dirname, '..');
const ler = (p: string) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));
const ipcaPath = 'src/data/series/ipca_anual.json';
const ipca = existsSync(join(ROOT, ipcaPath)) ? SerieIndicador.parse(ler(ipcaPath)) : undefined;

const linhas: string[] = [
  '# Somatórias de valores dos casos jurídicos',
  '',
  `Gerado por \`npm run aggregates\` em ${new Date().toISOString().slice(0, 10)}. Valores corrigidos pelo IPCA (dez/dez) até dezembro do último ano completo da série.`,
  'Regras: tipos de valor nunca são somados entre si; escopos nunca são misturados; valor repetido (mesmo tipo, valor e ano) no mesmo caso conta uma vez.',
  '',
];

for (const cand of ['flavio', 'lula'] as const) {
  const p = `src/data/juridico/${cand}.json`;
  if (!existsSync(join(ROOT, p))) continue;
  const casos = z.array(CasoJuridico).parse(ler(p));
  const { agregados, anoRef } = agregar(casos, ipca);
  linhas.push(`## ${NOME_CANDIDATO[cand]}`, '');
  for (const e of ORDEM_ESCOPOS) {
    const tipos = ORDEM_TIPOS.filter((t) => agregados[e][t]);
    if (!tipos.length) continue;
    linhas.push(`### Escopo: ${ROTULO_ESCOPO[e]}`, '', `| Tipo | Nominal | Corrigido (R$ de dez/${anoRef}) | Parcelas |`, '|---|---|---|---|');
    for (const t of tipos) {
      const c = agregados[e][t]!;
      linhas.push(`| ${ROTULO_TIPO_VALOR[t]} | ${reais(c.nominal)} | ${reais(c.corrigido)} | ${c.parcelas.length} |`);
    }
    linhas.push('');
    for (const t of tipos) {
      for (const pc of agregados[e][t]!.parcelas) {
        linhas.push(`- ${ROTULO_TIPO_VALOR[t]} · ${pc.caso_nome} · ${reais(pc.brl_nominal)} (${pc.ano}) · ${pc.descricao} · fonte: ${pc.fonte_veiculo} ${pc.fonte_url}`);
      }
    }
    linhas.push('');
  }
}

writeFileSync(join(ROOT, 'docs', 'AGREGADOS.md'), linhas.join('\n') + '\n', 'utf8');
console.log(linhas.join('\n'));
