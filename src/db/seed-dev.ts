import type { SQLiteDatabase } from 'expo-sqlite';

import type { NovaReceita } from '@/features/recipes/types';

import { inserirReceita } from './recipes-repository';

/** Exemplo de receita criada pelo usuário, só para desenvolvimento. */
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

    await inserirReceita(db, DO_USUARIO, {
      origem: 'usuario',
      icone: DO_USUARIO.categoria,
      salvaEm: agora.toISOString(),
      agora,
    });
  });
}
