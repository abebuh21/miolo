import { useSQLiteContext } from 'expo-sqlite';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import type { Usuario } from '@/db/users-repository';
import { registrarAviso } from '@/lib/log';

import { armazenamentoDeTentativas } from './attempts-store';
import type { AuthService, SessaoDoApp } from './auth-service';
import { criarAuthService } from './criar-auth-service';
import { criptoDoAparelho } from './device-crypto';
import { LimiteDeTentativas } from './login-attempts';
import { removerArquivo } from './profile-photo';
import { armazenamentoDeSessao } from './session-store';

/** Receitas criadas sem conta ficam com este dono até a primeira conta ser criada. */
export const USUARIO_VISITANTE = 0;

type AuthContexto = {
  /** `true` até saber se há sessão guardada. */
  carregando: boolean;
  sessao: SessaoDoApp;
  usuario: Usuario | null;
  /** Dono das receitas na tela: o usuário logado, ou o visitante. */
  usuarioId: number;
  servico: AuthService;
  /** A conta é do Firebase: exige internet para entrar, cadastrar e mexer na senha. */
  naNuvem: boolean;
  cadastrar: AuthService['cadastrar'];
  entrar: AuthService['entrar'];
  continuarSemConta: () => Promise<void>;
  sair: () => Promise<void>;
  excluirConta: AuthService['excluirConta'];
  atualizarPerfil: AuthService['atualizarPerfil'];
  alterarSenha: AuthService['alterarSenha'];
};

const Contexto = createContext<AuthContexto | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const db = useSQLiteContext();
  const [tentativas] = useState(() => new LimiteDeTentativas(armazenamentoDeTentativas));
  const servico = useMemo(
    () =>
      criarAuthService({
        db,
        sessao: armazenamentoDeSessao,
        cripto: criptoDoAparelho,
        tentativas,
        removerArquivo,
      }),
    [db, tentativas],
  );

  const [estado, setEstado] = useState<{ carregando: boolean; sessao: SessaoDoApp }>({
    carregando: true,
    sessao: null,
  });

  useEffect(() => {
    let cancelado = false;
    servico
      .sessaoAtual()
      .catch((erro) => {
        registrarAviso('Não foi possível ler a sessão.', erro);
        return null;
      })
      .then((sessao) => {
        if (!cancelado) setEstado({ carregando: false, sessao });
      });
    return () => {
      cancelado = true;
    };
  }, [servico]);

  const comUsuario = useCallback(
    (usuario: Usuario) => setEstado({ carregando: false, sessao: { tipo: 'usuario', usuario } }),
    [],
  );

  const valor = useMemo<AuthContexto>(() => {
    const usuario = estado.sessao?.tipo === 'usuario' ? estado.sessao.usuario : null;
    return {
      carregando: estado.carregando,
      sessao: estado.sessao,
      usuario,
      usuarioId: usuario?.id ?? USUARIO_VISITANTE,
      servico,
      naNuvem: servico.recuperarSenha !== undefined,
      cadastrar: async (entrada) => {
        const novo = await servico.cadastrar(entrada);
        comUsuario(novo);
        return novo;
      },
      entrar: async (entrada) => {
        const logado = await servico.entrar(entrada);
        comUsuario(logado);
        return logado;
      },
      continuarSemConta: async () => {
        await servico.continuarSemConta();
        setEstado({ carregando: false, sessao: { tipo: 'visitante' } });
      },
      sair: async () => {
        await servico.sair();
        setEstado({ carregando: false, sessao: null });
      },
      excluirConta: async (senha) => {
        await servico.excluirConta(senha);
        setEstado({ carregando: false, sessao: null });
      },
      atualizarPerfil: async (perfil) => {
        const atualizado = await servico.atualizarPerfil(perfil);
        comUsuario(atualizado);
        return atualizado;
      },
      alterarSenha: (entrada) => servico.alterarSenha(entrada),
    };
  }, [estado, servico, comUsuario]);

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useAuth(): AuthContexto {
  const contexto = useContext(Contexto);
  if (!contexto) throw new Error('useAuth precisa estar dentro de AuthProvider.');
  return contexto;
}

/** Avisa o layout raiz quando a sessão já foi lida, para a splash escolher a rota certa. */
export function SinalDaSessao({ onPronta }: { onPronta: () => void }) {
  const { carregando } = useAuth();
  useEffect(() => {
    if (!carregando) onPronta();
  }, [carregando, onPronta]);
  return null;
}
