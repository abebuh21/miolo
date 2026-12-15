// Textos e cores de cada e-mail. O visual fica em layout.html.
// Marcadores do Firebase (%LINK%, %EMAIL%, %APP_NAME%) ficam como estão: o Firebase
// (ou o servidor que enviar) troca na hora do envio. Não use %DISPLAY_NAME%: quando a
// pessoa ainda não tem nome salvo, o campo vem vazio ou com o próprio e-mail.

const p = (texto) =>
  `<p style="margin:0 0 14px;font-size:17px;line-height:1.55;color:#4A2C1F;text-align:center;">${texto}</p>`;

export const emails = [
  {
    arquivo: 'verificar-email',
    assunto: 'Confirme seu e-mail no Miolo',
    preheader: 'Falta só um passo para guardar suas receitas com carinho.',
    heroBg: '#E3EBD3',
    heroImg: 'mascote-comemorando.png',
    heroAlt: 'Mascote do Miolo, uma fatia de pão, com chapéu de festa',
    titulo: 'Bem-vindo ao Miolo!',
    paragrafos: [
      'Sua conta está quase pronta. Falta só confirmar que este <span style="white-space:nowrap;">e-mail</span> é seu.',
      'É rapidinho: toque no botão e pronto, suas receitas ficam guardadas com carinho.',
    ],
    botao: 'Confirmar meu e-mail',
    aviso: 'Não criou uma conta no Miolo? Pode ignorar este e-mail, nada será feito.',
    texto: {
      acao: 'Para confirmar seu e-mail, abra este endereço:',
    },
  },
  {
    arquivo: 'redefinir-senha',
    assunto: 'Escolha uma nova senha para o Miolo',
    preheader: 'Toque no botão para criar uma senha nova. Leva menos de um minuto.',
    heroBg: '#F7D6CE',
    heroImg: 'cadeado.png',
    heroAlt: 'Cadeado sorridente nas cores do Miolo',
    titulo: 'Vamos criar uma senha nova?',
    paragrafos: [
      'Recebemos um pedido para redefinir a senha da conta <strong>%EMAIL%</strong>.',
      'Toque no botão para escolher a nova. Por segurança, o link vale por pouco tempo.',
    ],
    botao: 'Escolher nova senha',
    aviso: 'Não foi você? Pode ignorar este e-mail: sua senha continua a mesma.',
    texto: {
      acao: 'Para escolher uma nova senha, abra este endereço:',
    },
  },
];

export const paragrafo = p;
