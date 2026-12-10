import { createContext, use, type ComponentRef } from 'react';
import type { TextInput, View } from 'react-native';

import type { ErrosDoForm } from '../../form-state';

export type Bloco = ComponentRef<typeof View>;
export type Alvo = ComponentRef<typeof TextInput> | Bloco;

type FormContextValue = {
  erros: ErrosDoForm;
  /** Área do campo, para rolar até ela. */
  registrarBloco: (campo: string, bloco: Bloco | null) => void;
  /** Onde o foco vai quando o campo tem erro. */
  registrarFoco: (campo: string, alvo: Alvo | null) => void;
  aoFocar: (campo: string) => void;
  /** Leva o foco para o próximo campo de texto. */
  avancar: (campo: string) => void;
  ultimoCampo: string;
};

export const FormContext = createContext<FormContextValue | null>(null);

export function useFormContext(): FormContextValue {
  const contexto = use(FormContext);
  if (!contexto) throw new Error('Campo usado fora do formulário de receita.');
  return contexto;
}
