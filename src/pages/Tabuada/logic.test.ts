import { respostaCorreta } from '../Resultados/logic';
import { contasDoNumero, DICAS, NUMEROS, vizinhos } from './logic';

describe('Tabuada logic', () => {
  it.each(NUMEROS)('creates only the multiplications and divisions of %i', (numero) => {
    const contas = contasDoNumero(numero);

    expect(contas.map(({ texto }) => texto).sort()).toEqual(NUMEROS.flatMap((fator) => [`${numero}x${fator}`, `${numero * fator}÷${numero}`]).sort());
    contas.forEach(({ texto, resposta }) => expect(resposta).toBe(respostaCorreta(texto)));
  });

  it('has its own tips for each number', () => {
    const dicas = NUMEROS.flatMap((numero) => DICAS[numero].dicas);

    expect(dicas).toHaveLength(30);
    expect(new Set(dicas).size).toBe(30);
  });

  it('returns only neighbors from 1 to 10', () => {
    expect(vizinhos(1)).toEqual([2]);
    expect(vizinhos(7)).toEqual([6, 8]);
    expect(vizinhos(10)).toEqual([9]);
  });
});
