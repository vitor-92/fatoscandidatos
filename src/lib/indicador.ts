import type { Choque, Mandato, SerieIndicador } from './schemas';
import { acumularTaxas, resumoPorMandato, serieAnual, type ResumoMandato } from './stats';
import { numero, sinal } from './format';
import type { ChartChoque, ChartMandato } from '@/components/TermShadedChart';

function anoFrac(iso: string): number {
  const d = new Date(`${iso}T00:00:00Z`);
  const ini = Date.UTC(d.getUTCFullYear(), 0, 1);
  const fim = Date.UTC(d.getUTCFullYear() + 1, 0, 1);
  return d.getUTCFullYear() + (d.getTime() - ini) / (fim - ini);
}

export function mandatosParaGrafico(mandatos: Mandato[]): ChartMandato[] {
  return mandatos.map((m) => ({
    id: m.id,
    rotulo: m.rotulo,
    rotuloCurto: m.rotulo_curto,
    inicio: anoFrac(m.inicio),
    fim: m.fim ? anoFrac(m.fim) + 1 / 365 : 2027,
    destaque: m.destaque,
  }));
}

/** Choques exibidos como linhas nos gráficos (os demais aparecem só no texto de contexto). */
export const CHOQUES_GRAFICO = ['crise-financeira-global', 'recessao-2014-2016', 'pandemia-covid-19', 'guerra-ucrania'];

const ROTULO_CURTO_CHOQUE: Record<string, string> = {
  'crise-financeira-global': 'Crise 2008',
  'recessao-2014-2016': 'Recessão',
  'pandemia-covid-19': 'Covid',
  'guerra-ucrania': 'Ucrânia',
};

export function choquesParaGrafico(choques: Choque[]): ChartChoque[] {
  return choques.filter((c) => CHOQUES_GRAFICO.includes(c.id)).map((c) => ({
    rotulo: ROTULO_CURTO_CHOQUE[c.id] ?? c.rotulo,
    inicio: /^\d{4}$/.test(c.inicio) ? Number(c.inicio) : anoFrac(c.inicio.length === 7 ? `${c.inicio}-01` : c.inicio),
    fim: c.fim ? (/^\d{4}$/.test(c.fim) ? Number(c.fim) + 1 : anoFrac(c.fim.length === 7 ? `${c.fim}-28` : c.fim)) : undefined,
  }));
}

export interface LinhaTabela extends ResumoMandato {
  acumulado: number | null;
  /** valor exibido na coluna principal (média ou valor ao fim) */
  principal: number | null;
  /** variação ponta a ponta formatada */
  pontaFmt: string;
}

export function ehPercentual(unidade: string): boolean {
  return /%/.test(unidade);
}

export function analisar(s: SerieIndicador, mandatos: Mandato[]) {
  // 1994 (ano do Plano Real, com hiperinflação no 1º semestre) fica fora da análise por mandato.
  const anual = serieAnual(s).filter((p) => Number(p.periodo) >= 1995);
  const resumo = resumoPorMandato(anual, mandatos);
  const pct = ehPercentual(s.unidade);
  const casas = s.casas_decimais;
  const acumula = s.id === 'ipca_anual';
  const linhas: LinhaTabela[] = resumo
    .filter((r) => r.anosComDado.length > 0)
    .map((r) => {
      const principal = s.agregacao_mandato === 'ultimo' ? r.final : s.agregacao_mandato === 'soma' ? r.soma : r.media;
      const acumulado = acumula ? acumularTaxas(r.anosComDado.map((a) => anual.find((p) => Number(p.periodo) === a)!.valor as number)) : null;
      let pontaFmt = '—';
      if (r.variacao !== null) {
        pontaFmt = pct ? sinal(r.variacao, casas, ' p.p.') : r.variacaoPct !== null ? sinal(r.variacaoPct, 1, '%') : sinal(r.variacao, casas);
      }
      return { ...r, principal, acumulado, pontaFmt };
    });
  const ultimoAno = anual.filter((p) => p.valor !== null).at(-1)?.periodo ?? '';
  const primeiroAno = anual.filter((p) => p.valor !== null)[0]?.periodo ?? '';
  return { anual, linhas, ultimoAno, primeiroAno, pct };
}

const ROTULO_AGREG = { media: 'média anual', soma: 'soma no mandato', ultimo: 'valor no fim do mandato' } as const;
export const rotuloAgregacao = (s: SerieIndicador) => ROTULO_AGREG[s.agregacao_mandato];

/** Leitura em 3 partes (fato, contexto, ressalva) gerada a partir dos números. */
export function leitura(s: SerieIndicador, linhas: LinhaTabela[], choques: Choque[], ultimoAno: string) {
  const casas = s.casas_decimais;
  const alvo = ['lula_1', 'lula_2', 'bolsonaro', 'lula_3'];
  const partes = alvo
    .map((id) => linhas.find((l) => l.mandato === id))
    .filter((l): l is LinhaTabela => !!l && l.principal !== null)
    .map((l) => {
      const anos = l.anosComDado;
      const periodo = `${anos[0]}–${anos[anos.length - 1]}`;
      const parcial = l.mandato === 'lula_3' ? '; mandato em curso' : '';
      return `${l.rotulo} (${periodo}${parcial}): ${numero(l.principal, casas)}`;
    });
  const agreg = ROTULO_AGREG[s.agregacao_mandato];
  const fato = partes.length
    ? `${s.nome}, ${agreg} (${s.unidade}) — ${partes.join('; ')}.`
    : `A série disponível não cobre os mandatos de Lula e de Jair Bolsonaro.`;
  const anosCobertos = new Set(linhas.filter((l) => ['lula_1', 'lula_2', 'bolsonaro', 'lula_3'].includes(l.mandato)).flatMap((l) => l.anosComDado));
  const anosDe = (c: Choque) => {
    const a = Number(c.inicio.slice(0, 4));
    const b = c.fim ? Number(c.fim.slice(0, 4)) : a;
    return { a, b, txt: a === b ? String(a) : `${a}–${b}` };
  };
  const PRINCIPAIS = ['boom-commodities', ...CHOQUES_GRAFICO];
  const relevantes = choques.filter((c) => PRINCIPAIS.includes(c.id)).filter((c) => {
    const { a, b } = anosDe(c);
    for (let x = a; x <= b; x++) if (anosCobertos.has(x)) return true;
    return false;
  });
  const contexto = relevantes.length
    ? `Choques e crises nos mandatos comparados: ${relevantes.map((c) => `${c.rotulo.replace(/\s\d{4}(–\d{4})?$/, '')} (${anosDe(c).txt})`).join('; ')}.`
    : '';
  const ressalva = [
    'A evolução do indicador em um mandato não mede, sozinha, o efeito das decisões daquele governo.',
    ...(s.quebras ?? []),
  ].join(' ');
  return { fato, contexto, ressalva, ultimoAno };
}
