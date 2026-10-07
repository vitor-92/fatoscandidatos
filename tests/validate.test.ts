import { describe, expect, it } from 'vitest';
import { validarArquivo, schemaFor } from '../src/lib/validate';

const fonte = {
  titulo: 'Lei nº 11.096, de 13 de janeiro de 2005',
  veiculo: 'Planalto',
  url: 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2005/lei/l11096.htm',
  tipo: 'primaria',
  data_publicacao: '2005-01-13',
  data_acesso: '2026-10-07',
  trecho: 'Institui o Programa Universidade para Todos - PROUNI',
};

const fato = {
  id: 'lula-prouni-2005',
  candidato: 'lula',
  escopo: 'pessoal',
  categoria: 'realizacao',
  tema: 'educacao',
  titulo: 'Lei 11.096/2005 instituiu o ProUni',
  resumo: 'Lei sancionada em 13 de janeiro de 2005 instituiu o Programa Universidade para Todos.',
  fontes: [fonte],
  verificado_em: '2026-10-07',
};

describe('validarArquivo', () => {
  it('aceita fato válido', () => {
    const p = validarArquivo('fatos/lula.json', [fato]).filter((x) => x.nivel === 'erro');
    expect(p).toEqual([]);
  });

  it('rejeita fato sem fontes', () => {
    const p = validarArquivo('fatos/lula.json', [{ ...fato, fontes: [] }]);
    expect(p.some((x) => x.nivel === 'erro')).toBe(true);
  });

  it('rejeita id duplicado', () => {
    const p = validarArquivo('fatos/lula.json', [fato, fato]);
    expect(p.some((x) => x.mensagem.includes('duplicado'))).toBe(true);
  });

  it('rejeita Wikipédia como fonte', () => {
    const f = { ...fato, fontes: [{ ...fonte, url: 'https://pt.wikipedia.org/wiki/ProUni' }] };
    expect(validarArquivo('fatos/lula.json', [f]).some((x) => x.mensagem.includes('Wikipédia'))).toBe(true);
  });

  it('exige versoes_conflitantes quando contestado', () => {
    const p = validarArquivo('fatos/lula.json', [{ ...fato, contestado: true }]);
    expect(p.some((x) => x.caminho.includes('versoes_conflitantes'))).toBe(true);
  });

  it('avisa trecho longo e termo valorativo', () => {
    const f = { ...fato, titulo: 'Programa polêmico', fontes: [{ ...fonte, trecho: 'x'.repeat(350) }] };
    const p = validarArquivo('fatos/lula.json', [f]);
    expect(p.some((x) => x.nivel === 'aviso' && x.mensagem.includes('> 300'))).toBe(true);
    expect(p.some((x) => x.nivel === 'aviso' && x.mensagem.includes('valorativo'))).toBe(true);
  });

  it('caso jurídico: fonte_idx fora do intervalo e escopo pessoal sem envolvimento', () => {
    const caso = {
      id: 'x',
      candidato: 'flavio',
      escopo: 'pessoal',
      nome: 'Caso X',
      orgao: 'STF',
      crimes_imputados: [],
      resumo: 'Resumo do caso de teste.',
      linha_do_tempo: [{ data: '2020-01-01', evento: 'Abertura', fonte_idx: 3 }],
      status: 'sem_envolvimento_pessoal',
      status_atualizado_em: '2026-10-07',
      valores: [],
      fontes: [fonte],
      verificado_em: '2026-10-07',
    };
    const p = validarArquivo('juridico/flavio.json', [caso]).filter((x) => x.nivel === 'erro');
    expect(p.some((x) => x.mensagem.includes('fonte_idx'))).toBe(true);
    expect(p.some((x) => x.mensagem.includes('sem_envolvimento_pessoal'))).toBe(true);
  });

  it('data futura é erro', () => {
    const f = { ...fato, fontes: [{ ...fonte, data_acesso: '2027-01-01' }] };
    expect(validarArquivo('fatos/lula.json', [f]).some((x) => x.mensagem.includes('futura'))).toBe(true);
  });

  it('mapeia schemas por caminho', () => {
    expect(schemaFor('series/pib_crescimento.json')).not.toBeNull();
    expect(schemaFor('desconhecido.json')).toBeNull();
  });
});
