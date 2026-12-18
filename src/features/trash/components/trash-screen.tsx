import { router } from 'expo-router';
import { Trash2 } from 'lucide-react-native';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { ConfirmModal } from '@/components/confirm-modal';
import { Botao } from '@/components/form/botao';
import { Pagina } from '@/components/pagina';
import { useToast } from '@/components/toast';
import type { ResumoReceita } from '@/features/recipes/types';
import { DIAS_NA_LIXEIRA } from '@/features/recipes/trash';
import { colors, spacing, typography } from '@/theme';

import { useTrash } from '../use-trash';
import { TrashCard } from './trash-card';

type Pendente = { tipo: 'uma'; receita: ResumoReceita } | { tipo: 'todas' } | null;

const voltarAoCaderno = () => router.dismissTo({ pathname: '/', params: { aba: 'minhas' } });

export function TrashScreen() {
  const { receitas, agora, carregando, falhou, ocupado, recarregar, restaurar, excluir, esvaziar } =
    useTrash();
  const mostrarAviso = useToast();
  const [pendente, setPendente] = useState<Pendente>(null);

  const confirmar = async () => {
    const alvo = pendente;
    if (!alvo) return;
    const ok = alvo.tipo === 'uma' ? await excluir(alvo.receita.id) : await esvaziar();
    setPendente(null);
    if (ok) mostrarAviso(alvo.tipo === 'uma' ? 'Receita excluída de vez' : 'Lixeira esvaziada');
  };

  const restaurarReceita = async (receita: ResumoReceita) => {
    if (await restaurar(receita.id)) mostrarAviso('Receita restaurada');
  };

  return (
    <Pagina titulo="Lixeira">
      {carregando ? (
        <View style={styles.centro}>
          <ActivityIndicator
            size="large"
            color={colors.morangoDoce}
            accessibilityLabel="Carregando a lixeira"
          />
        </View>
      ) : falhou ? (
        <View style={styles.centro}>
          <Text role="heading" style={styles.vazioTitulo}>
            Não deu para abrir a lixeira
          </Text>
          <Text style={styles.texto}>
            O app não conseguiu ler os dados guardados no aparelho. Tente de novo.
          </Text>
          <Botao rotulo="Tentar de novo" onPress={recarregar} />
        </View>
      ) : receitas.length === 0 ? (
        <View style={styles.centro}>
          <View style={styles.vazioIcone} aria-hidden>
            <Trash2 size={40} strokeWidth={2.5} color={colors.morangoDoce} />
          </View>
          <Text role="heading" style={styles.vazioTitulo}>
            A lixeira está vazia
          </Text>
          <Text style={styles.texto}>
            Quando você mover uma receita para cá, ela espera {DIAS_NA_LIXEIRA} dias antes de ser
            apagada de vez.
          </Text>
          <Botao
            rotulo="Voltar ao meu caderno"
            onPress={voltarAoCaderno}
            style={styles.botaoDoVazio}
          />
        </View>
      ) : (
        <>
          <Text style={styles.texto}>
            As receitas ficam aqui por {DIAS_NA_LIXEIRA} dias antes de serem apagadas de vez.
          </Text>
          <Botao
            rotulo="Esvaziar lixeira"
            variante="secundario"
            desabilitado={ocupado}
            onPress={() => setPendente({ tipo: 'todas' })}
          />
          <View style={styles.lista}>
            {receitas.map((receita) => (
              <TrashCard
                key={receita.id}
                receita={receita}
                agora={agora}
                desabilitado={ocupado}
                onRestaurar={() => restaurarReceita(receita)}
                onExcluir={() => setPendente({ tipo: 'uma', receita })}
              />
            ))}
          </View>
        </>
      )}

      <ConfirmModal
        visivel={pendente !== null}
        titulo={pendente?.tipo === 'todas' ? 'Esvaziar a lixeira?' : 'Excluir de vez?'}
        mensagem={
          pendente?.tipo === 'todas'
            ? `As ${receitas.length} receitas da lixeira serão apagadas para sempre. Não dá para desfazer.`
            : `“${pendente?.tipo === 'uma' ? pendente.receita.titulo : ''}” será apagada para sempre. Não dá para desfazer.`
        }
        rotuloConfirmar={pendente?.tipo === 'todas' ? 'Esvaziar lixeira' : 'Excluir de vez'}
        rotuloCancelar="Manter na lixeira"
        onConfirmar={confirmar}
        onCancelar={() => setPendente(null)}
        ocupado={ocupado}
      />
    </Pagina>
  );
}

const styles = StyleSheet.create({
  // No meio da área livre da tela, não colado no cabeçalho.
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xxxl,
  },
  botaoDoVazio: {
    marginTop: spacing.sm,
  },
  vazioIcone: {
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 40,
    backgroundColor: colors.morangoClaro,
  },
  vazioTitulo: {
    ...typography.title,
    textAlign: 'center',
    color: colors.chocolate,
  },
  texto: {
    ...typography.body,
    textAlign: 'center',
    color: colors.textoSuave,
  },
  lista: {
    gap: spacing.md,
  },
});
