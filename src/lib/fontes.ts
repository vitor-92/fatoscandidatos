import { casos, choques, eleicao, fatos, glossario, governos, planos, posicoes, series } from './data';
import type { Fonte } from './schemas';

export interface FonteAgrupada {
  url: string;
  titulo: string;
  veiculo: string;
  tipo: Fonte['tipo'] | 'dados';
  data_publicacao?: string;
  data_acesso: string;
  arquivo_url?: string;
  usos: { rotulo: string; href: string }[];
}

export interface Grupo {
  id: string;
  nome: string;
  fontes: FonteAgrupada[];
}

type FonteMin = Omit<Fonte, 'tipo' | 'trecho'> & { tipo: FonteAgrupada['tipo'] };

function adicionar(map: Map<string, FonteAgrupada>, f: FonteMin, uso: { rotulo: string; href: string }) {
  const cur = map.get(f.url);
  if (cur) {
    if (!cur.usos.some((u) => u.href === uso.href)) cur.usos.push(uso);
    return;
  }
  map.set(f.url, {
    url: f.url,
    titulo: f.titulo,
    veiculo: f.veiculo,
    tipo: f.tipo,
    data_publicacao: f.data_publicacao,
    data_acesso: f.data_acesso,
    arquivo_url: f.arquivo_url,
    usos: [uso],
  });
}

const ordenar = (m: Map<string, FonteAgrupada>) =>
  [...m.values()].sort((a, b) => a.veiculo.localeCompare(b.veiculo, 'pt-BR') || a.titulo.localeCompare(b.titulo, 'pt-BR'));

export function gruposDeFontes(): Grupo[] {
  const grupos: Grupo[] = [];
  for (const c of ['flavio', 'lula'] as const) {
    const m = new Map<string, FonteAgrupada>();
    const pag = c === 'flavio' ? '/flavio-bolsonaro' : '/lula';
    for (const f of fatos[c]) for (const x of f.fontes) adicionar(m, x, { rotulo: f.titulo, href: `${pag}#fato-${f.id}` });
    for (const k of casos[c]) for (const x of k.fontes) adicionar(m, x, { rotulo: k.nome, href: `/justica#caso-${k.id}` });
    for (const p of posicoes[c]) for (const x of p.evidencias) adicionar(m, x, { rotulo: `Posição: ${p.tema}`, href: `/posicoes#${p.tema_id}` });
    const pl = planos[c];
    if (pl)
      adicionar(
        m,
        { titulo: pl.titulo_documento ?? 'Plano de governo', veiculo: 'TSE', url: pl.url_pdf_tse, tipo: 'primaria', data_acesso: pl.verificado_em },
        { rotulo: 'Plano de governo', href: '/planos-de-governo' },
      );
    grupos.push({ id: c, nome: c === 'flavio' ? 'Flávio Bolsonaro' : 'Lula', fontes: ordenar(m) });
  }
  const g = new Map<string, FonteAgrupada>();
  for (const it of governos) for (const x of it.fontes) adicionar(g, x, { rotulo: it.titulo, href: `/comparar#area-${it.area}` });
  grupos.push({ id: 'governos', nome: 'Governos comparados', fontes: ordenar(g) });

  const s = new Map<string, FonteAgrupada>();
  for (const it of series)
    adicionar(
      s,
      { titulo: `${it.nome} — ${it.fonte.serie_id}`, veiculo: it.fonte.orgao, url: it.fonte.url_humana, tipo: 'dados', data_acesso: it.fonte.coletado_em },
      { rotulo: it.nome, href: `/${it.grupo === 'A' ? 'economia' : 'desenvolvimento'}#ind-${it.id}` },
    );
  for (const c of choques) adicionar(s, c.fonte, { rotulo: `Contexto: ${c.rotulo}`, href: '/economia' });
  grupos.push({ id: 'indicadores', nome: 'Indicadores', fontes: ordenar(s) });

  const o = new Map<string, FonteAgrupada>();
  if (eleicao) for (const x of eleicao.fontes) adicionar(o, x, { rotulo: 'Eleição 2026', href: '/eleicao-2026' });
  for (const t of glossario) if (t.fonte) adicionar(o, t.fonte, { rotulo: `Glossário: ${t.termo}`, href: '/metodologia#glossario' });
  if (o.size) grupos.push({ id: 'outros', nome: 'Eleição e glossário', fontes: ordenar(o) });
  return grupos;
}
