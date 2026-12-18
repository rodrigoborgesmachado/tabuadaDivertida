import { embaralhar } from '../ContandoBichinhos/logic';

export const NUMEROS = Array.from({ length: 10 }, (_, i) => i + 1);

export const rotaDaTabuada = (numero: number) => `/tabuada-do-${numero}`;

export const vizinhos = (numero: number) => [numero - 1, numero + 1].filter((vizinho) => NUMEROS.includes(vizinho));

export const contasDoNumero = (numero: number, random: () => number = Math.random) => embaralhar(
  NUMEROS.flatMap((fator) => [
    { texto: `${numero}x${fator}`, resposta: numero * fator },
    { texto: `${numero * fator}÷${numero}`, resposta: fator },
  ]),
  random
);

export const DICAS: Record<number, { resumo: string; dicas: string[] }> = {
  1: {
    resumo: 'A tabuada do 1 é a mais fácil de todas e o melhor ponto de partida para quem está começando.',
    dicas: [
      'Todo número multiplicado por 1 é ele mesmo: 1 × 8 = 8.',
      'Pense em grupos: 1 caixa com 6 lápis tem 6 lápis.',
      'Na divisão acontece o mesmo: dividir por 1 não muda o número, então 9 ÷ 1 = 9.',
    ],
  },
  2: {
    resumo: 'A tabuada do 2 é a tabuada do dobro: basta somar o número com ele mesmo.',
    dicas: [
      'Some o número duas vezes: 2 × 7 é o mesmo que 7 + 7 = 14.',
      'Os resultados são sempre pares e terminam em 2, 4, 6, 8 ou 0.',
      'Para dividir por 2, pense na metade: 16 ÷ 2 = 8.',
    ],
  },
  3: {
    resumo: 'A tabuada do 3 é o dobro do número mais ele mesmo, e os resultados seguem um padrão curioso.',
    dicas: [
      'Faça o dobro e some mais uma vez: 3 × 7 é 14 + 7 = 21.',
      'Some os algarismos do resultado: até o 30, a soma é sempre 3, 6 ou 9. Em 24, por exemplo, 2 + 4 = 6.',
      'Conte de 3 em 3 em voz alta: 3, 6, 9, 12, 15 e assim por diante.',
    ],
  },
  4: {
    resumo: 'A tabuada do 4 é o dobro do dobro: quem sabe a do 2 já sabe metade do caminho.',
    dicas: [
      'Dobre duas vezes: para 4 × 6, o dobro de 6 é 12 e o dobro de 12 é 24.',
      'Os finais dos resultados se repetem na ordem 4, 8, 2, 6 e 0.',
      'Para dividir por 4, faça a metade da metade: a metade de 32 é 16 e a metade de 16 é 8.',
    ],
  },
  5: {
    resumo: 'A tabuada do 5 tem um padrão simples: todos os resultados terminam em 5 ou 0.',
    dicas: [
      'Multiplicando por número par, o resultado termina em 0. Por número ímpar, termina em 5.',
      'Multiplique por 10 e divida por 2: para 5 × 8, metade de 80 é 40.',
      'Use o relógio: cada número vale 5 minutos, então o ponteiro no 3 marca 5 × 3 = 15 minutos.',
    ],
  },
  6: {
    resumo: 'A tabuada do 6 é o dobro da tabuada do 3 e também pode ser montada a partir da do 5.',
    dicas: [
      'Use a do 5 e some mais uma vez: 6 × 7 é 35 + 7 = 42.',
      'Dobre a tabuada do 3: como 3 × 8 = 24, então 6 × 8 = 48.',
      'Multiplicando por um número par até 8, o resultado termina nesse mesmo número: 6 × 4 = 24 e 6 × 8 = 48.',
    ],
  },
  7: {
    resumo: 'A tabuada do 7 costuma ser considerada a mais difícil, mas fica simples quando você quebra a conta em partes.',
    dicas: [
      'Separe o 7 em 5 + 2: para 7 × 8, faça 5 × 8 = 40 e 2 × 8 = 16. Somando, 56.',
      'Lembre da sequência 5, 6, 7, 8: 56 = 7 × 8.',
      'Pense nas semanas: 4 semanas têm 7 × 4 = 28 dias.',
    ],
  },
  8: {
    resumo: 'A tabuada do 8 é o dobro da tabuada do 4: dobrando três vezes, você chega ao resultado.',
    dicas: [
      'Dobre três vezes: para 8 × 7, faça 14, 28 e 56.',
      'O final dos resultados diminui de 2 em 2: 8, 6, 4, 2, 0 e começa de novo.',
      'Use a do 10 e tire o dobro: 8 × 6 é 60 - 12 = 48.',
    ],
  },
  9: {
    resumo: 'A tabuada do 9 é cheia de truques e dá até para resolver com os dedos das mãos.',
    dicas: [
      'Use a do 10 e tire o número: 9 × 7 é 70 - 7 = 63.',
      'Os algarismos do resultado sempre somam 9: em 63, 6 + 3 = 9.',
      'Com as mãos abertas, abaixe o dedo da posição do número. Em 9 × 4, abaixe o quarto dedo: ficam 3 de um lado e 6 do outro, 36.',
    ],
  },
  10: {
    resumo: 'A tabuada do 10 é uma das mais rápidas de aprender e ajuda a resolver as tabuadas do 5 e do 9.',
    dicas: [
      'Coloque um zero no final do número: 10 × 7 = 70.',
      'Para dividir por 10, tire o zero do final: 80 ÷ 10 = 8.',
      'Treine com dinheiro: 6 notas de 10 reais são 60 reais.',
    ],
  },
};
