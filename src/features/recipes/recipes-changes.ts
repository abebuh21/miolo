type Ouvinte = () => void;

const ouvintes = new Set<Ouvinte>();

/** Avisa as listas abertas que as receitas mudaram por fora delas (ex.: Desfazer de um aviso). */
export function avisarMudancaDeReceitas(): void {
  ouvintes.forEach((ouvinte) => ouvinte());
}

export function aoMudarReceitas(ouvinte: Ouvinte): () => void {
  ouvintes.add(ouvinte);
  return () => {
    ouvintes.delete(ouvinte);
  };
}
