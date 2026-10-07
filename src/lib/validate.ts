import { z } from 'zod';
import {
  CasoJuridico,
  Choque,
  Eleicao2026,
  Fato,
  GovernoFato,
  ImagemCandidato,
  Mandato,
  PlanoGoverno,
  Posicao,
  SerieIndicador,
  TermoGlossario,
  type Fonte,
} from './schemas';

/** Qual schema valida cada arquivo (caminho relativo a src/data, com barras normais). */
export function schemaFor(rel: string): z.ZodType | null {
  if (rel === 'fatos/governos.json') return z.array(GovernoFato);
  if (/^fatos\/(flavio|lula)\.json$/.test(rel)) return z.array(Fato);
  if (/^juridico\/(flavio|lula)\.json$/.test(rel)) return z.array(CasoJuridico);
  if (/^posicoes\/(flavio|lula)\.json$/.test(rel)) return z.array(Posicao);
  if (/^planos\/(flavio|lula)\.json$/.test(rel)) return PlanoGoverno;
  if (/^series\/[a-z0-9_]+\.json$/.test(rel)) return SerieIndicador;
  if (rel === 'mandatos.json') return z.array(Mandato);
  if (rel === 'choques.json') return z.array(Choque);
  if (rel === 'imagens.json') return z.array(ImagemCandidato);
  if (rel === 'glossario.json') return z.array(TermoGlossario);
  if (rel === 'eleicao-2026.json') return Eleicao2026;
  return null;
}

export interface Problema {
  arquivo: string;
  caminho: string;
  mensagem: string;
  nivel: 'erro' | 'aviso';
}

const HOJE = '2026-12-31';

function coletarFontes(v: unknown, path: string, out: { path: string; f: Fonte }[]) {
  if (Array.isArray(v)) {
    v.forEach((x, i) => coletarFontes(x, `${path}[${i}]`, out));
  } else if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>;
    if (typeof o.url === 'string' && typeof o.trecho === 'string' && typeof o.data_acesso === 'string') {
      out.push({ path, f: o as unknown as Fonte });
    }
    for (const [k, x] of Object.entries(o)) coletarFontes(x, path ? `${path}.${k}` : k, out);
  }
}

/** Regras extras além do schema: trecho ≤ 300 (aviso), datas futuras, ids duplicados, palavras valorativas. */
const VALORATIVAS = [
  'polêmic',
  'escandal',
  'brilhante',
  'desastros',
  'vergonhos',
  'heroic',
  'histórico feito',
  'genial',
  'criminoso',
  'mentiroso',
  'corrupto',
];

export function validarArquivo(rel: string, dados: unknown, hoje = HOJE): Problema[] {
  const out: Problema[] = [];
  const schema = schemaFor(rel);
  if (!schema) {
    out.push({ arquivo: rel, caminho: '', mensagem: 'arquivo sem schema conhecido', nivel: 'aviso' });
    return out;
  }
  const r = schema.safeParse(dados);
  if (!r.success) {
    for (const issue of r.error.issues) {
      out.push({ arquivo: rel, caminho: issue.path.join('.'), mensagem: issue.message, nivel: 'erro' });
    }
  }
  // ids duplicados
  if (Array.isArray(dados)) {
    const vistos = new Set<string>();
    dados.forEach((d, i) => {
      const id = (d as { id?: string; tema_id?: string }).id ?? (d as { tema_id?: string }).tema_id;
      if (!id) return;
      if (vistos.has(id)) out.push({ arquivo: rel, caminho: `[${i}]`, mensagem: `id duplicado: ${id}`, nivel: 'erro' });
      vistos.add(id);
    });
  }
  // fontes
  const fontes: { path: string; f: Fonte }[] = [];
  coletarFontes(dados, '', fontes);
  for (const { path, f } of fontes) {
    if (f.trecho.length > 300)
      out.push({ arquivo: rel, caminho: path, mensagem: `trecho com ${f.trecho.length} caracteres (> 300)`, nivel: 'aviso' });
    if (f.data_acesso > hoje) out.push({ arquivo: rel, caminho: path, mensagem: `data_acesso futura: ${f.data_acesso}`, nivel: 'erro' });
    if (f.data_publicacao && f.data_publicacao > hoje)
      out.push({ arquivo: rel, caminho: path, mensagem: `data_publicacao futura: ${f.data_publicacao}`, nivel: 'erro' });
    if (/wikipedia\.org/i.test(f.url))
      out.push({ arquivo: rel, caminho: path, mensagem: 'Wikipédia não pode ser fonte', nivel: 'erro' });
  }
  // linguagem valorativa em títulos/resumos
  const textos: { path: string; t: string }[] = [];
  const visitar = (v: unknown, p: string) => {
    if (Array.isArray(v)) v.forEach((x, i) => visitar(x, `${p}[${i}]`));
    else if (v && typeof v === 'object')
      for (const [k, x] of Object.entries(v)) {
        if (['titulo', 'resumo', 'posicao_resumo', 'resultado', 'leitura'].includes(k) && typeof x === 'string' && !p.includes('fontes') && !p.includes('evidencias'))
          textos.push({ path: `${p}.${k}`, t: x });
        else visitar(x, p ? `${p}.${k}` : k);
      }
  };
  visitar(dados, '');
  for (const { path, t } of textos) {
    const low = t.toLowerCase();
    for (const w of VALORATIVAS)
      if (low.includes(w)) out.push({ arquivo: rel, caminho: path, mensagem: `possível termo valorativo: "${w}"`, nivel: 'aviso' });
  }
  // séries: períodos duplicados
  if (rel.startsWith('series/') && dados && typeof dados === 'object' && Array.isArray((dados as { dados?: unknown[] }).dados)) {
    const per = new Set<string>();
    for (const p of (dados as { dados: { periodo: string }[] }).dados) {
      if (per.has(p.periodo)) out.push({ arquivo: rel, caminho: 'dados', mensagem: `período duplicado ${p.periodo}`, nivel: 'erro' });
      per.add(p.periodo);
    }
  }
  return out;
}

/** Simetria: contagem por candidato e categoria. */
export function contarPorCategoria(fatos: { candidato: string; categoria: string; fontes: { tipo: string }[] }[]) {
  const out: Record<string, Record<string, { fatos: number; primarias: number }>> = {};
  for (const f of fatos) {
    const c = (out[f.candidato] ??= {});
    const k = (c[f.categoria] ??= { fatos: 0, primarias: 0 });
    k.fatos++;
    k.primarias += f.fontes.filter((x) => x.tipo === 'primaria').length;
  }
  return out;
}
