import { describe, expect, it } from 'vitest';
import { acumularTaxas, anualizar, deflacionar, indiceDeVariacoes, mediaAnualIndice, resumoPorMandato } from '../src/lib/stats';
import { dataCurta, dataExtenso, numero, reais, sinal } from '../src/lib/format';
import type { Mandato } from '../src/lib/schemas';

const mandatos: Mandato[] = [
  { id: 'a', presidente: 'A', rotulo: 'A', rotulo_curto: 'A', inicio: '2001-01-01', fim: '2002-12-31', anos_media: [2001, 2002], destaque: 'neutro' },
  { id: 'b', presidente: 'B', rotulo: 'B', rotulo_curto: 'B', inicio: '2003-01-01', fim: null, anos_media: [2003, 2006], destaque: 'lula' },
];

describe('stats', () => {
  it('anualiza por média, soma e último', () => {
    const d = [
      { periodo: '2020-01', valor: 1 },
      { periodo: '2020-02', valor: 3 },
      { periodo: '2021-01', valor: 5 },
      { periodo: '2021-02', valor: null },
    ];
    expect(anualizar(d, 'media')).toEqual([{ periodo: '2020', valor: 2 }, { periodo: '2021', valor: 5 }]);
    expect(anualizar(d, 'soma')[0]!.valor).toBe(4);
    expect(anualizar(d, 'ultimo')[0]!.valor).toBe(3);
  });

  it('resume por mandato com herança, ponta a ponta e parcial', () => {
    const anual = [
      { periodo: '2000', valor: 10 },
      { periodo: '2001', valor: 2 },
      { periodo: '2002', valor: 4 },
      { periodo: '2003', valor: 6 },
      { periodo: '2004', valor: 8 },
    ];
    const [a, b] = resumoPorMandato(anual, mandatos);
    expect(a!.media).toBe(3);
    expect(a!.inicial).toBe(10);
    expect(a!.final).toBe(4);
    expect(a!.variacao).toBe(-6);
    expect(a!.variacaoPct).toBeCloseTo(-60);
    expect(a!.parcial).toBe(false);
    expect(b!.media).toBe(7);
    expect(b!.parcial).toBe(true);
    expect(b!.anosComDado).toEqual([2003, 2004]);
  });

  it('mandato sem dado retorna nulos', () => {
    const [a] = resumoPorMandato([{ periodo: '1990', valor: 1 }], mandatos);
    expect(a!.media).toBeNull();
    expect(a!.variacao).toBeNull();
  });

  it('acumula taxas', () => {
    expect(acumularTaxas([10, 10])).toBeCloseTo(21);
    expect(acumularTaxas([])).toBe(0);
  });

  it('deflaciona pelo índice médio anual', () => {
    const idx = indiceDeVariacoes([
      { periodo: '2020-01', valor: 0 },
      { periodo: '2021-01', valor: 10 },
    ]);
    const media = mediaAnualIndice(idx);
    expect(deflacionar(100, 2020, 2021, media)).toBeCloseTo(110);
    expect(deflacionar(100, 1999, 2021, media)).toBeNull();
  });
});

describe('format', () => {
  it('datas pt-BR', () => {
    expect(dataExtenso('2021-03-08')).toBe('8 de março de 2021');
    expect(dataExtenso('2021-03')).toBe('março de 2021');
    expect(dataCurta('2021-03-08')).toBe('08/03/2021');
    expect(dataExtenso(undefined)).toBe('');
  });
  it('números pt-BR', () => {
    expect(numero(1234.5, 1)).toBe('1.234,5');
    expect(numero(null)).toBe('—');
    expect(sinal(2.5, 1, ' p.p.')).toBe('+2,5 p.p.');
    expect(sinal(-1, 0)).toBe('−1');
    expect(reais(1.2e9)).toBe('R$ 1,2 bilhão');
    expect(reais(3.4e9)).toBe('R$ 3,4 bilhões');
    expect(reais(2_500_000)).toBe('R$ 2,5 milhões');
  });
});

import { refsFonte } from '../src/lib/format';
describe('refsFonte', () => {
  it('converte índices base 0 para numeração exibida', () => {
    expect(refsFonte('A diz X [fonte 0]; B diz Y [fonte 2].')).toBe('A diz X [1]; B diz Y [3].');
    expect(refsFonte('Ambos [fontes 0 e 1].')).toBe('Ambos [1, 2].');
    expect(refsFonte(undefined)).toBe('');
  });
});
