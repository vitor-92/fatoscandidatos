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

export function choquesParaGrafico(choques: Choque[]): ChartChoque[] {
  return choques.map((c) => ({
    rotulo: c.rotulo,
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
  const anual = serieAnual(s);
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
  const anosCobertos = new Set(linhas.flatMap((l) => l.anosComDado));
  const choquesNoPeriodo = choques.filter((c) => anosCobertos.has(Number(c.inicio.slice(0, 4))));
  const contexto = choquesNoPeriodo.length
    ? `No período da série houve choques externos ou internos que afetam o indicador: ${choquesNoPeriodo.map((c) => c.rotulo.toLowerCase()).join('; ')}.`
    : '';
  const ressalva = [
    'A comparação mostra a evolução do indicador em cada mandato, mas não mede, isoladamente, o efeito das decisões de cada governo, que dependem também do cenário internacional, do Congresso, do Banco Central e de decisões anteriores.',
    ...(s.quebras ?? []),
  ].join(' ');
  return { fato, contexto, ressalva, ultimoAno };
}
