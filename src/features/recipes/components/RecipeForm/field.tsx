import { CircleAlert } from 'lucide-react-native';
import type { ReactNode } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { colors, radius, spacing, typography } from '@/theme';

import { useFormContext } from './form-context';

export const FIELD_HEIGHT = 52;
const ACAO_LARGURA = 36;

export function FieldLabel({ texto, opcional }: { texto: string; opcional?: boolean }) {
  return (
    <Text style={styles.label}>
      {texto}
      {opcional && <Text style={styles.optional}> (opcional)</Text>}
    </Text>
  );
}

/** Mensagens de campos lado a lado, em largura total, abaixo da linha. */
export function RowErrors({ campos }: { campos: string[] }) {
  const { erros } = useFormContext();
  return campos.map((campo) => <FieldError key={campo} mensagem={erros[campo]} />);
}

/** Erro de uma lista inteira (itens demais), com o bloco que a tela procura ao salvar. */
export function ListError({ campo }: { campo: 'ingredientes' | 'passos' }) {
  const { erros, registrarBloco } = useFormContext();
  // Sem erro não ocupa lugar, para não abrir um vão entre o título e a lista.
  if (!erros[campo]) return null;

  return (
    <View ref={(bloco) => registrarBloco(campo, bloco)} collapsable={false}>
      <FieldError mensagem={erros[campo]} />
    </View>
  );
}

/** A mensagem vem com ícone para o erro não depender só da cor. */
export function FieldError({ mensagem }: { mensagem?: string }) {
  if (!mensagem) return null;

  return (
    <View style={styles.error} aria-live="polite">
      <View style={styles.errorIcon} aria-hidden>
        <CircleAlert size={16} strokeWidth={2.75} color={colors.morangoDoce} />
      </View>
      <Text style={styles.errorText}>{mensagem}</Text>
    </View>
  );
}

type TextFieldProps = Omit<TextInputProps, 'style'> & {
  campo: string;
  rotulo: string;
  opcional?: boolean;
  /** Nome lido pelo leitor de tela, quando o rótulo visível não basta sozinho. */
  descricao?: string;
  /** Para campos lado a lado, cuja mensagem é mostrada por `RowErrors`. */
  semMensagem?: boolean;
  style?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  /** Um botão dentro do campo, à direita (a folha de escolha da lista, por exemplo). */
  acao?: ReactNode;
};

export function TextField({
  campo,
  rotulo,
  opcional,
  descricao,
  semMensagem,
  style,
  inputStyle,
  acao,
  multiline,
  ...props
}: TextFieldProps) {
  const { erros, registrarBloco, registrarFoco, aoFocar, avancar, ultimoCampo } = useFormContext();
  const erro = erros[campo];
  const ultimo = campo === ultimoCampo;
  const nome = descricao ?? rotulo;

  return (
    <View ref={(bloco) => registrarBloco(campo, bloco)} style={[styles.field, style]}>
      <FieldLabel texto={rotulo} opcional={opcional} />
      <View>
        <TextInput
          ref={(entrada) => registrarFoco(campo, entrada)}
          accessibilityLabel={opcional ? `${nome}, opcional` : nome}
          accessibilityHint={erro}
          placeholderTextColor={colors.textoSuave}
          multiline={multiline}
          returnKeyType={multiline ? undefined : ultimo ? 'done' : 'next'}
          submitBehavior={multiline ? 'newline' : ultimo ? 'blurAndSubmit' : 'submit'}
          onSubmitEditing={multiline || ultimo ? undefined : () => avancar(campo)}
          onFocus={() => aoFocar(campo)}
          style={[
            styles.input,
            multiline && styles.multiline,
            acao ? styles.comAcao : null,
            inputStyle,
            erro ? styles.invalid : null,
          ]}
          {...props}
        />
        {acao && <View style={styles.acao}>{acao}</View>}
      </View>
      {!semMensagem && <FieldError mensagem={erro} />}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: spacing.xs,
  },
  label: {
    ...typography.fieldLabel,
    color: colors.chocolate,
  },
  optional: {
    ...typography.fieldHint,
    color: colors.textoSuave,
  },
  input: {
    ...typography.input,
    minWidth: 0,
    minHeight: FIELD_HEIGHT,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.chocolate,
    backgroundColor: colors.papel,
    borderWidth: 1,
    borderColor: colors.borda,
    borderRadius: radius.tile,
  },
  comAcao: {
    paddingRight: ACAO_LARGURA + spacing.sm * 2,
  },
  acao: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: spacing.sm,
    justifyContent: 'center',
  },
  multiline: {
    minHeight: 96,
    paddingTop: spacing.md,
    textAlignVertical: 'top',
  },
  invalid: {
    borderWidth: 2,
    borderColor: colors.morangoDoce,
  },
  error: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  errorIcon: {
    paddingTop: 2,
  },
  errorText: {
    ...typography.fieldHint,
    flex: 1,
    color: colors.morangoDoce,
  },
});
