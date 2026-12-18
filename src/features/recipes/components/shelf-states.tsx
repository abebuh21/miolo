import { Plus } from 'lucide-react-native';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';

import { NotebookIllustration } from './notebook-illustration';
import { SearchIllustration } from './search-illustration';

const BUTTON_HEIGHT = 60;
const BUTTON_MAX_WIDTH = 320;
const ALTURA_DO_DESENHO = 200;
// Altura fixa da mensagem (título + até 3 linhas): assim o botão de baixo fica no mesmo lugar
// no caderno vazio e na tela sem resultado, não importa quantas linhas o texto ocupe.
const ALTURA_DA_MENSAGEM = 108;
// Só um pouco menor que o caderno (200); o resto do vão da linha de filtros (44 + 12) vem da mensagem.
const ALTURA_DA_LUPA = 176;
const ALTURA_DA_MENSAGEM_SEM_RESULTADO = 84;

export function LoadingState() {
  return (
    <View style={styles.container}>
      <ActivityIndicator
        size="large"
        color={colors.morangoDoce}
        accessibilityLabel="Carregando receitas"
      />
    </View>
  );
}

type EmptyNotebookProps = {
  onExplorar: () => void;
  onCriar: () => void;
};

export function EmptyNotebook({ onExplorar, onCriar }: EmptyNotebookProps) {
  return (
    <View style={[styles.container, styles.notebook]}>
      <View style={styles.illustration} aria-hidden>
        <NotebookIllustration />
      </View>
      <View style={styles.areaDaMensagem}>
        <Message
          title="Seu caderno está vazio"
          text="Salve receitas do catálogo ou crie a sua, e tenha tudo à mão na hora de assar."
        />
      </View>
      <View style={styles.actions}>
        <Button label="Explorar o catálogo" onPress={onExplorar} />
        <Button label="Criar minha receita" onPress={onCriar} secondary withPlus />
      </View>
    </View>
  );
}

export function NoResults({ onLimpar }: { onLimpar: () => void }) {
  return (
    <View style={[styles.container, styles.notebook]}>
      <View style={styles.lupa} aria-hidden>
        <SearchIllustration />
      </View>
      <View style={styles.areaDaMensagemSemResultado}>
        <Message
          title="Nenhuma receita encontrada"
          text="Tente outro nome, ou limpe a busca e o filtro para ver todas."
        />
      </View>
      <View style={styles.actions}>
        {/* Ocupa o lugar do "Explorar o catálogo": o resto fica como no caderno vazio. */}
        <View style={styles.lugarDoPrimeiroBotao} />
        <Button label="Limpar filtros" onPress={onLimpar} />
      </View>
    </View>
  );
}

export function EmptyCatalog({ onCriar }: { onCriar: () => void }) {
  return (
    <View style={styles.container}>
      <Message
        title="O catálogo ainda está vazio"
        text="As receitas do Miolo chegam em breve. Enquanto isso, que tal criar a sua?"
      />
      <View style={styles.actions}>
        <Button label="Criar minha receita" onPress={onCriar} secondary withPlus />
      </View>
    </View>
  );
}

export function ReadError({ onTentar }: { onTentar: () => void }) {
  return (
    <View style={styles.container} role="alert">
      <Message
        title="Não deu para abrir as receitas"
        text="O app não conseguiu ler os dados guardados no aparelho. Toque em “Tentar de novo”."
      />
      <View style={styles.actions}>
        <Button label="Tentar de novo" onPress={onTentar} />
      </View>
    </View>
  );
}

function Message({ title, text }: { title: string; text: string }) {
  return (
    <View style={styles.message}>
      <Text role="heading" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

type ButtonProps = {
  label: string;
  onPress: () => void;
  secondary?: boolean;
  withPlus?: boolean;
};

function Button({ label, onPress, secondary, withPlus }: ButtonProps) {
  return (
    <Pressable
      role="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary ? styles.secondary : styles.primary,
        pressed && styles.pressed,
      ]}>
      {withPlus && (
        <View aria-hidden>
          <Plus size={25} strokeWidth={4.8} color={colors.chocolate} />
        </View>
      )}
      <Text style={[styles.buttonText, !secondary && styles.primaryText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing.xxl,
    paddingTop: spacing.xxxl,
  },
  // A linha de filtros (44 + 12) que só esta tela mostra empurra o resto para baixo. A lupa 24 px mais
  // baixa e a mensagem de 2 linhas (84, e não os 108 do caderno) compensam quase tudo, e o botão cai
  // perto de onde cai o "Criar minha receita".
  lupa: {
    width: (ALTURA_DA_LUPA * 240) / 200,
    height: ALTURA_DA_LUPA,
    marginBottom: -spacing.sm,
  },
  areaDaMensagemSemResultado: {
    height: ALTURA_DA_MENSAGEM_SEM_RESULTADO,
  },
  areaDaMensagem: {
    height: ALTURA_DA_MENSAGEM,
  },
  lugarDoPrimeiroBotao: {
    height: BUTTON_HEIGHT,
  },
  notebook: {
    paddingTop: spacing.md,
  },
  illustration: {
    // Medidas fixas: com largura em % e aspectRatio, a altura sobra acima e abaixo do desenho.
    width: 240,
    height: ALTURA_DO_DESENHO,
    // Compensa a margem vazia embaixo do desenho.
    marginBottom: -spacing.sm,
  },
  message: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  title: {
    ...typography.title,
    textAlign: 'center',
    color: colors.morangoDoce,
  },
  text: {
    ...typography.message,
    textAlign: 'center',
    color: colors.textoMedio,
  },
  actions: {
    width: '100%',
    maxWidth: BUTTON_MAX_WIDTH,
    gap: spacing.md,
  },
  button: {
    minHeight: BUTTON_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  // morangoDoce em vez do morango do Figma: o texto claro precisa de contraste 4,5:1.
  primary: {
    backgroundColor: colors.morangoDoce,
  },
  secondary: {
    borderWidth: 3,
    borderColor: colors.miolo,
  },
  pressed: {
    opacity: 0.7,
  },
  buttonText: {
    ...typography.button,
    flexShrink: 1,
    textAlign: 'center',
    color: colors.chocolate,
  },
  primaryText: {
    color: colors.papel,
  },
});
