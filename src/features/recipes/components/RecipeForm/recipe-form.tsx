import { router, usePreventRemove } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { FilePen } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ConfirmModal } from '@/components/confirm-modal';
import { useToast } from '@/components/toast';
import {
  atualizarReceita,
  criarReceita,
  moverParaLixeira,
  restaurarDaLixeira,
} from '@/db/recipes-repository';
import { useAuth } from '@/features/auth/auth-provider';
import { avisarMudancaDeReceitas } from '../../recipes-changes';
import { registrarAviso } from '@/lib/log';
import { colors, layout, spacing } from '@/theme';

import {
  adicionarIngrediente,
  adicionarPasso,
  campoDoPasso,
  deReceita,
  formVazio,
  moverPasso,
  mudarIngrediente,
  mudarPasso,
  ordemDosCampos,
  removerIngrediente,
  removerPasso,
  temAlteracoes,
  validarFormulario,
  type FormReceita,
} from '../../form-state';
import { LIMITE_INGREDIENTES } from '../../limites';
import type { Receita } from '../../types';
import { ListError } from './field';
import { FormContext, type Alvo, type Bloco } from './form-context';
import { FormFooter } from './form-footer';
import { ETAPAS, ScreenHeader, StepSelector, type Etapa } from './form-header';
import { GeneralSection } from './general-section';
import { IngredientCard } from './ingredient-card';
import { AddButton, SectionHeading } from './list-parts';
import { StepsSection, type Rolagem } from './steps-section';
import { YieldSection } from './yield-section';

/** Folga acima do campo ou da seção para onde a tela rola. */
const MARGEM = spacing.lg;
/** Tempo para o teclado abrir antes de conferir se o campo ficou visível. */
const ESPERA_DO_TECLADO_MS = 300;
/** Tempo máximo que o atalho do topo espera a rolagem chegar, para a etapa não ficar presa. */
const DURACAO_MAXIMA_DA_ROLAGEM_MS = 800;

export function fecharFormulario() {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}

type RecipeFormProps = { modo: 'criar' } | { modo: 'editar'; receita: Receita };

export function RecipeForm(props: RecipeFormProps) {
  const receita = props.modo === 'editar' ? props.receita : null;
  const editando = receita !== null;
  const db = useSQLiteContext();
  const { usuarioId } = useAuth();
  const insets = useSafeAreaInsets();
  const mostrarAviso = useToast();

  const [inicial] = useState(() => (receita ? deReceita(receita) : formVazio()));
  const [form, setForm] = useState(inicial);
  const [tentouSalvar, setTentouSalvar] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [falhouAoSalvar, setFalhouAoSalvar] = useState(false);
  const [lixeira, setLixeira] = useState<'fechada' | 'confirmando' | 'movendo' | 'falhou'>(
    'fechada',
  );
  /** Navegação barrada, à espera de a pessoa decidir se descarta o que digitou. */
  const [saidaPendente, setSaidaPendente] = useState<{ continuar: () => void } | null>(null);
  const [saindo, setSaindo] = useState(false);
  const [etapa, setEtapa] = useState<Etapa>('dados');
  const [rolagemTravada, setRolagemTravada] = useState(false);

  const erros = tentouSalvar ? validarFormulario(form).erros : {};

  // Impede que dois toques seguidos gravem duas vezes, antes de o botão desabilitar.
  const gravando = useRef(false);

  const liberarSaida = usePreventRemove(!saindo && temAlteracoes(inicial, form), ({ repeat }) =>
    setSaidaPendente({ continuar: repeat }),
  );

  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const area = useRef<Bloco>(null);
  const conteudo = useRef<Bloco>(null);
  const posicao = useRef(0);
  const alturaVisivel = useRef(0);
  const alturaDoConteudo = useRef(0);
  const faixa = useRef({ topo: 0, base: 0 });
  const secoes = useRef<Record<Etapa, number>>({ dados: 0, ingredientes: 0, passos: 0 });
  const blocos = useRef(new Map<string, Bloco>());
  const focos = useRef(new Map<string, Alvo>());
  const campoFocado = useRef<string | null>(null);
  /** Enquanto a rolagem vai até uma etapa escolhida no topo, a etapa não acompanha as seções do caminho. */
  const irParaAlvo = useRef<{ y: number; ate: number } | null>(null);

  const rolarPara = (y: number, animated = true) =>
    scroll.current?.scrollTo({ y: Math.max(0, y), animated });

  const mostrarCampo = (campo: string, sempre = false) => {
    const bloco = blocos.current.get(campo);
    if (!bloco || !conteudo.current) return;
    bloco.measureLayout(conteudo.current, (_x, y, _largura, altura) => {
      const escondido = y < posicao.current || y + altura > posicao.current + alturaVisivel.current;
      if (sempre || escondido) rolarPara(y - MARGEM);
    });
  };

  const mostrarCampoRef = useRef(mostrarCampo);
  useEffect(() => {
    mostrarCampoRef.current = mostrarCampo;
  });

  useEffect(() => {
    const teclado = Keyboard.addListener('keyboardDidShow', () => {
      if (campoFocado.current) mostrarCampoRef.current(campoFocado.current);
    });
    return () => teclado.remove();
  }, []);

  const focar = (campo: string) => {
    const alvo = focos.current.get(campo);
    if (!alvo) return;
    alvo.focus();
    if (Platform.OS !== 'web') AccessibilityInfo.sendAccessibilityEvent(alvo, 'focus');
  };

  const contexto = {
    erros,
    registrarBloco: (campo: string, bloco: Bloco | null) => {
      if (bloco) blocos.current.set(campo, bloco);
      else blocos.current.delete(campo);
    },
    registrarFoco: (campo: string, alvo: Alvo | null) => {
      if (alvo) focos.current.set(campo, alvo);
      else focos.current.delete(campo);
    },
    aoFocar: (campo: string) => {
      campoFocado.current = campo;
      setTimeout(() => mostrarCampoRef.current(campo), ESPERA_DO_TECLADO_MS);
    },
    avancar: (campo: string) => {
      const ordem = ordemDosCampos(form);
      const proximo = ordem
        .slice(ordem.indexOf(campo) + 1)
        .find((c) => focos.current.has(c) && !c.endsWith(':unidade'));
      if (proximo) focar(proximo);
    },
    ultimoCampo: campoDoPasso(form.passos[form.passos.length - 1].chave, 'segundos'),
  };

  const rolagem: Rolagem = {
    posicao: () => posicao.current,
    rolarPor: (distancia) => {
      const limite = alturaDoConteudo.current - alturaVisivel.current;
      posicao.current = Math.min(Math.max(0, posicao.current + distancia), Math.max(0, limite));
      rolarPara(posicao.current, false);
    },
    area: () => faixa.current,
    travar: setRolagemTravada,
  };

  const mudar = (mudanca: Partial<FormReceita>) => setForm((f) => ({ ...f, ...mudanca }));

  const irParaEtapa = (destino: Etapa) => {
    Keyboard.dismiss();
    setEtapa(destino);
    const y = Math.max(0, destino === 'dados' ? 0 : secoes.current[destino] - MARGEM / 2);
    irParaAlvo.current = { y, ate: Date.now() + DURACAO_MAXIMA_DA_ROLAGEM_MS };
    rolarPara(y);
  };

  const acompanharRolagem = (y: number) => {
    posicao.current = y;
    const alvo = irParaAlvo.current;
    if (alvo) {
      const chegou = Math.abs(y - alvo.y) < 2 || Date.now() > alvo.ate;
      if (!chegou) return;
      irParaAlvo.current = null;
      return;
    }
    const noFim = y + alturaVisivel.current >= alturaDoConteudo.current - MARGEM;
    const visivel = noFim
      ? 'passos'
      : [...ETAPAS].reverse().find(({ id }) => y + alturaVisivel.current / 3 >= secoes.current[id])
          ?.id;
    setEtapa(visivel ?? 'dados');
  };

  const voltarParaEstante = (mensagem: string, acao?: { rotulo: string; aoTocar: () => void }) => {
    setSaindo(true);
    liberarSaida();
    mostrarAviso(mensagem, acao);
    router.dismissTo({ pathname: '/', params: { aba: 'minhas' } });
  };

  const salvar = async () => {
    if (gravando.current) return;
    const { entrada, primeiroErro } = validarFormulario(form);
    setTentouSalvar(true);
    if (primeiroErro) {
      // Espera as mensagens entrarem na tela, porque elas mudam a posição dos campos.
      setTimeout(() => {
        mostrarCampoRef.current(primeiroErro, true);
        focar(primeiroErro);
      }, 100);
      return;
    }

    gravando.current = true;
    setSalvando(true);
    setFalhouAoSalvar(false);
    Keyboard.dismiss();
    try {
      if (receita) await atualizarReceita(db, usuarioId, receita.id, entrada);
      else await criarReceita(db, usuarioId, entrada);
      voltarParaEstante(receita ? 'Alterações salvas' : 'Receita salva em Minhas Receitas');
    } catch (erro) {
      registrarAviso('Não foi possível salvar a receita.', erro);
      gravando.current = false;
      setSalvando(false);
      setFalhouAoSalvar(true);
    }
  };

  const confirmarLixeira = async () => {
    if (!receita || gravando.current) return;
    gravando.current = true;
    setLixeira('movendo');
    try {
      const id = receita.id;
      await moverParaLixeira(db, usuarioId, id, new Date());
      setLixeira('fechada');
      voltarParaEstante('Receita movida para a lixeira', {
        rotulo: 'Desfazer',
        aoTocar: () => {
          restaurarDaLixeira(db, usuarioId, id)
            .then(avisarMudancaDeReceitas)
            .catch((erro) => registrarAviso('Não foi possível desfazer.', erro));
        },
      });
    } catch (erro) {
      registrarAviso('Não foi possível mover a receita para a lixeira.', erro);
      gravando.current = false;
      setLixeira('falhou');
    }
  };

  const descartar = () => {
    const saida = saidaPendente;
    setSaidaPendente(null);
    setSaindo(true);
    saida?.continuar();
  };

  const bordas = {
    paddingLeft: insets.left + spacing.xl,
    paddingRight: insets.right + spacing.xl,
  };

  return (
    <FormContext value={contexto}>
      <KeyboardAvoidingView style={styles.screen} behavior="padding">
        <View style={[styles.top, bordas, { paddingTop: insets.top + spacing.md }]}>
          <View style={styles.column}>
            <ScreenHeader
              titulo={editando ? 'Editar receita' : 'Nova receita'}
              onFechar={fecharFormulario}
            />
            <StepSelector ativa={etapa} onEscolher={irParaEtapa} />
          </View>
        </View>

        <View
          ref={area}
          style={styles.scrollArea}
          onLayout={(e) => {
            alturaVisivel.current = e.nativeEvent.layout.height;
            area.current?.measureInWindow((_x, y, _largura, altura) => {
              faixa.current = { topo: y, base: y + altura };
            });
          }}>
          <ScrollView
            ref={scroll}
            scrollEnabled={!rolagemTravada}
            keyboardShouldPersistTaps="handled"
            scrollEventThrottle={32}
            onScrollBeginDrag={() => {
              irParaAlvo.current = null;
            }}
            onScroll={(e) => acompanharRolagem(e.nativeEvent.contentOffset.y)}
            onContentSizeChange={(_largura, altura) => {
              alturaDoConteudo.current = altura;
            }}>
            <View
              ref={conteudo}
              style={[styles.content, bordas, { paddingBottom: insets.bottom + spacing.xxl }]}>
              <View
                style={[styles.column, styles.section]}
                onLayout={(e) => {
                  secoes.current.dados = e.nativeEvent.layout.y;
                }}>
                <GeneralSection form={form} onMudar={mudar} />
                <YieldSection form={form} onMudar={mudar} />
              </View>

              <View
                style={[styles.column, styles.list]}
                onLayout={(e) => {
                  secoes.current.ingredientes = e.nativeEvent.layout.y;
                }}>
                <SectionHeading titulo="Ingredientes" legenda="Mínimo de 1 ingrediente" />
                <ListError campo="ingredientes" />
                {form.ingredientes.map((ingrediente, i) => (
                  <IngredientCard
                    key={ingrediente.chave}
                    ingrediente={ingrediente}
                    numero={i + 1}
                    unico={form.ingredientes.length === 1}
                    onMudar={(mudanca) =>
                      setForm((f) => mudarIngrediente(f, ingrediente.chave, mudanca))
                    }
                    onRemover={() => setForm((f) => removerIngrediente(f, ingrediente.chave).form)}
                  />
                ))}
                <AddButton
                  rotulo="Adicionar ingrediente"
                  motivo={
                    form.ingredientes.length >= LIMITE_INGREDIENTES
                      ? `Máximo de ${LIMITE_INGREDIENTES} ingredientes`
                      : undefined
                  }
                  onPress={() => setForm(adicionarIngrediente)}
                />
              </View>

              <View
                style={styles.column}
                onLayout={(e) => {
                  secoes.current.passos = e.nativeEvent.layout.y;
                }}>
                <StepsSection
                  passos={form.passos}
                  rolagem={rolagem}
                  onMudar={(chave, mudanca) => setForm((f) => mudarPasso(f, chave, mudanca))}
                  onRemover={(chave) => setForm((f) => removerPasso(f, chave).form)}
                  onMover={(de, para) => setForm((f) => moverPasso(f, de, para))}
                  onAdicionar={() => setForm(adicionarPasso)}
                />
              </View>

              <View style={styles.column}>
                <FormFooter
                  editando={editando}
                  salvando={salvando}
                  falhou={falhouAoSalvar}
                  onSalvar={salvar}
                  onMoverParaLixeira={() => {
                    Keyboard.dismiss();
                    setLixeira('confirmando');
                  }}
                />
              </View>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>

      {receita && (
        <ConfirmModal
          visivel={lixeira !== 'fechada'}
          titulo="Mover para a lixeira?"
          mensagem={`“${receita.titulo}” será movida para a lixeira. Você pode restaurar em até 30 dias.`}
          rotuloConfirmar="Mover para a lixeira"
          rotuloCancelar="Manter receita"
          ocupado={lixeira === 'movendo'}
          erro={
            lixeira === 'falhou'
              ? 'Não deu para mover, porque o app não conseguiu gravar no aparelho. Tente de novo.'
              : null
          }
          onConfirmar={confirmarLixeira}
          onCancelar={() => setLixeira('fechada')}
        />
      )}
      <ConfirmModal
        visivel={saidaPendente !== null}
        titulo="Descartar alterações?"
        mensagem="Você perde o que digitou."
        rotuloConfirmar="Descartar"
        rotuloCancelar="Continuar editando"
        Icone={FilePen}
        onConfirmar={descartar}
        onCancelar={() => setSaidaPendente(null)}
      />
    </FormContext>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.creme,
  },
  top: {
    paddingBottom: spacing.md,
  },
  scrollArea: {
    flex: 1,
  },
  content: {
    gap: spacing.xl,
    paddingTop: spacing.xs,
  },
  column: {
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
    gap: spacing.md,
  },
  section: {
    gap: spacing.lg,
  },
  list: {
    gap: spacing.md,
  },
});
