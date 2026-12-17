import { act } from 'react';
import { createRoot, type TestInstance } from 'test-renderer';

import { QuantityCard } from '../quantity-card';

jest.mock('lucide-react-native', () => new Proxy({}, { get: () => () => null }));
jest.mock('react-native-svg', () => {
  const { View } = jest.requireActual('react-native');
  const Vazio = () => <View />;
  return { __esModule: true, default: Vazio, Defs: Vazio, LinearGradient: Vazio, Rect: Vazio, Stop: Vazio };
});

const aoDigitar = jest.fn();
const aoEscolher = jest.fn();

async function desenhar(extra: { texto?: string; erro?: string | null } = {}) {
  const raiz = createRoot();
  await act(async () =>
    raiz.render(
      <QuantityCard
        texto={extra.texto ?? '100'}
        onChangeText={aoDigitar}
        unidade="ml"
        onSelecionarUnidade={aoEscolher}
        erro={extra.erro}
      />,
    ),
  );
  return raiz.container;
}

const campo = (tela: TestInstance) =>
  tela.queryAll((no) => no.props.accessibilityLabel === 'Valor a converter')[0];

beforeEach(() => jest.clearAllMocks());

describe('QuantityCard', () => {
  it('o campo tem rótulo, teclado decimal e tamanho máximo', async () => {
    const tela = await desenhar();
    const entrada = campo(tela);

    expect(entrada.props.value).toBe('100');
    expect(entrada.props.keyboardType).toBe('decimal-pad');
    expect(entrada.props.maxLength).toBe(8);
    expect(entrada.props.accessibilityHint).toBe('Em mililitros');
  });

  it('digitar avisa a mudança, com vírgula ou ponto', async () => {
    const tela = await desenhar();

    await act(async () => campo(tela).props.onChangeText('2,5'));
    expect(aoDigitar).toHaveBeenCalledWith('2,5');
  });

  it('sem erro, não mostra mensagem', async () => {
    const tela = await desenhar();

    expect(tela.queryAll((no) => no.props.role === 'alert')).toHaveLength(0);
    expect(campo(tela).props['aria-invalid']).toBe(false);
  });

  it('com erro, mostra a mensagem como alerta e marca o campo', async () => {
    const tela = await desenhar({ erro: 'Digite um valor maior que zero.' });
    const [alerta] = tela.queryAll((no) => no.props.role === 'alert');

    expect(alerta.queryAll((no) => no.type === 'Text')[0].children.join('')).toBe(
      'Digite um valor maior que zero.',
    );
    expect(alerta.props.accessibilityLiveRegion).toBe('polite');
    expect(campo(tela).props['aria-invalid']).toBe(true);
  });

  it('trocar o chip avisa a unidade nova', async () => {
    const tela = await desenhar();
    const [xicara] = tela.queryAll((no) => no.props.accessibilityLabel === 'xícara');

    await act(async () => xicara.props.onClick({}));
    expect(aoEscolher).toHaveBeenCalledWith('xícara');
  });
});
