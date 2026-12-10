import type { SQLiteDatabase } from 'expo-sqlite';

import type { NovaReceita } from '@/features/recipes/types';

import { inserirReceita } from './recipes-repository';

// TODO(catalogo): dados só de desenvolvimento. O catálogo real, com os 32 ícones, é outra issue.
const NATIVAS: { icone: string; receita: NovaReceita }[] = [
  {
    icone: 'pao-de-leite',
    receita: {
      titulo: 'Pão de leite macio',
      categoria: 'paes',
      nivel: 'medio',
      tempoTotalMin: 150,
      rendimentoQtd: 8,
      rendimentoUnidade: 'pães',
      ingredientes: [
        { nome: 'Farinha de trigo', quantidade: 500, unidade: 'g' },
        { nome: 'Leite morno', quantidade: 250, unidade: 'ml' },
        { nome: 'Ovo', quantidade: 1, unidade: 'un' },
        { nome: 'Açúcar', quantidade: 3, unidade: 'colher de sopa' },
        { nome: 'Fermento biológico seco', quantidade: 10, unidade: 'g' },
        { nome: 'Sal', quantidade: 1, unidade: 'colher de chá', escala: false },
      ],
      passos: [
        { titulo: 'Misture', instrucao: 'Junte tudo até formar uma massa.' },
        { titulo: 'Sove', instrucao: 'Sove até a massa ficar lisa.', duracaoSeg: 600 },
        { titulo: 'Descanse', instrucao: 'Cubra e deixe dobrar de tamanho.', duracaoSeg: 3600 },
        { titulo: 'Asse', instrucao: 'Modele os pães e asse a 180 °C.', duracaoSeg: 1500 },
      ],
    },
  },
  {
    icone: 'bolo-de-cenoura',
    receita: {
      titulo: 'Bolo de cenoura',
      categoria: 'bolos',
      nivel: 'facil',
      tempoTotalMin: 60,
      rendimentoQtd: 1,
      rendimentoUnidade: 'forma média',
      ingredientes: [
        { nome: 'Cenoura', quantidade: 3, unidade: 'un' },
        { nome: 'Ovo', quantidade: 3, unidade: 'un' },
        { nome: 'Óleo', quantidade: 1, unidade: 'xícara' },
        { nome: 'Açúcar', quantidade: 2, unidade: 'xícara' },
        { nome: 'Farinha de trigo', quantidade: 2, unidade: 'xícara' },
        { nome: 'Fermento químico', quantidade: 1, unidade: 'colher de sopa' },
      ],
      passos: [
        { titulo: 'Bata', instrucao: 'Bata cenoura, ovos e óleo no liquidificador.' },
        { titulo: 'Misture', instrucao: 'Incorpore os secos com uma colher.' },
        { titulo: 'Asse', instrucao: 'Asse a 180 °C em forma untada.', duracaoSeg: 2400 },
      ],
    },
  },
];

const DO_USUARIO: NovaReceita = {
  titulo: 'Brigadeiro da casa',
  categoria: 'doces',
  nivel: 'facil',
  rendimentoQtd: 30,
  rendimentoUnidade: 'unidades',
  ingredientes: [
    { nome: 'Leite condensado', quantidade: 395, unidade: 'g' },
    { nome: 'Cacau em pó', quantidade: 3, unidade: 'colher de sopa' },
    { nome: 'Granulado', quantidade: null, unidade: 'g', escala: false },
  ],
  passos: [
    { titulo: 'Cozinhe', instrucao: 'Mexa em fogo baixo até desgrudar.', duracaoSeg: 600 },
    { titulo: 'Enrole', instrucao: 'Depois de frio, enrole e passe no granulado.' },
  ],
};

export async function semearBancoVazio(db: SQLiteDatabase, agora: Date = new Date()) {
  await db.withTransactionAsync(async () => {
    const linha = await db.getFirstAsync<{ total: number }>(
      'SELECT COUNT(*) AS total FROM recipes',
    );
    if (linha?.total) return;

    for (const { icone, receita } of NATIVAS) {
      await inserirReceita(db, receita, { origem: 'nativa', icone, salvaEm: null, agora });
    }
    await inserirReceita(db, DO_USUARIO, {
      origem: 'usuario',
      icone: DO_USUARIO.categoria,
      salvaEm: agora.toISOString(),
      agora,
    });
  });
}
