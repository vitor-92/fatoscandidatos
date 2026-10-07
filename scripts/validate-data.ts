/**
 * Valida todos os JSON de src/data contra os schemas e regras editoriais.
 * Uso: npm run validate:data [-- --strict]   (--strict trata avisos como erro)
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { validarArquivo, contarPorCategoria, type Problema } from '../src/lib/validate';

const ROOT = join(import.meta.dirname, '..', 'src', 'data');
const strict = process.argv.includes('--strict');
const quiet = process.argv.includes('--quiet');

function listar(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? listar(p) : n.endsWith('.json') ? [p] : [];
  });
}

const problemas: Problema[] = [];
const arquivos = listar(ROOT);
const fatosTodos: { candidato: string; categoria: string; fontes: { tipo: string }[] }[] = [];

for (const abs of arquivos) {
  const rel = relative(ROOT, abs).split(sep).join('/');
  if (rel === 'agregados.json') continue;
  let dados: unknown;
  try {
    dados = JSON.parse(readFileSync(abs, 'utf8'));
  } catch (e) {
    problemas.push({ arquivo: rel, caminho: '', mensagem: `JSON inválido: ${(e as Error).message}`, nivel: 'erro' });
    continue;
  }
  problemas.push(...validarArquivo(rel, dados));
  if (/^fatos\/(flavio|lula)\.json$/.test(rel) && Array.isArray(dados)) fatosTodos.push(...(dados as typeof fatosTodos));
}

const erros = problemas.filter((p) => p.nivel === 'erro');
const avisos = problemas.filter((p) => p.nivel === 'aviso');

if (!quiet) {
  for (const p of problemas) console.log(`${p.nivel === 'erro' ? 'ERRO ' : 'aviso'} ${p.arquivo} ${p.caminho}: ${p.mensagem}`);
  console.log('\nSimetria (fatos / fontes primárias por categoria):');
  console.table(
    Object.fromEntries(
      Object.entries(contarPorCategoria(fatosTodos)).map(([c, cats]) => [
        c,
        Object.fromEntries(Object.entries(cats).map(([k, v]) => [k, `${v.fatos} / ${v.primarias}`])),
      ]),
    ),
  );
}
console.log(`\n${arquivos.length} arquivos · ${erros.length} erros · ${avisos.length} avisos`);
process.exit(erros.length > 0 || (strict && avisos.length > 0) ? 1 : 0);
