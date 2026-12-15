# E-mails da conta

Visual dos e-mails que o Firebase Authentication envia na conta na nuvem ([`nuvem.md`](nuvem.md)): **verificação de e-mail** e **redefinição de senha**. Os arquivos ficam em [`emails/`](../emails).

| Pasta ou arquivo | O que é |
| :-- | :-- |
| `emails/src/layout.html` | O visual (tabelas e CSS inline, que é o que os leitores de e-mail aceitam) |
| `emails/src/emails.mjs` | Textos, assunto e cores de cada e-mail. **É aqui que se edita o texto** |
| `emails/src/cadeado.svg` | Ilustração do e-mail de senha (o mascote do e-mail de verificação é `assets/mascote/`) |
| `emails/hosting/email/` | Imagens em PNG, publicadas no Firebase Hosting (e-mail não carrega SVG nem imagem do aparelho) |
| `emails/dist/` | **Resultado pronto**, gerado por `npm run emails`. Não edite à mão |
| `emails/.preview/` | Prévia local com dados de exemplo (fora do Git). Abra no navegador |

Depois de mexer em `src/`, rode `npm run emails` e leve o `dist/` junto no commit. O CI roda `npm run emails:conferir`, que reprova marcador desconhecido, imagem sem `alt`, `<style>` e `%DISPLAY_NAME%`.

## Limite do plano Spark

No console (Authentication > Modelos), a **mensagem** só é editável na **redefinição de senha**. Na **verificação de e-mail** só dá para mudar remetente, responder-para e assunto; o corpo fica fixo.

| E-mail | No console (Spark) | HTML completo |
| :-- | :-- | :-- |
| Redefinição de senha | tudo: remetente, assunto e mensagem | cole `redefinir-senha.mensagem.html` |
| Verificação de e-mail | remetente e assunto | só com envio por servidor (ver [abaixo](#verificação-com-visual-completo)) |

## Colar no console

1. **Publique as imagens** (uma vez, e de novo se mudar algum PNG): `npx firebase-tools deploy --only hosting`. O `firebase.json` já aponta para `emails/hosting`. Confira que `https://miolo-caderno-de-receitas-app.web.app/email/logo-miolo.png` abre. Se o endereço do seu projeto for outro, rode `EMAIL_IMG_BASE=https://SEU-ENDERECO/email npm run emails` e use o `dist/` novo.
2. Authentication > **Modelos** > **Redefinição de senha** > lápis:
   - **Nome do remetente:** `Miolo`
   - **Assunto:** o de `emails/dist/redefinir-senha.assunto.txt` (*Escolha uma nova senha para o Miolo*)
   - **Mensagem:** o conteúdo inteiro de `emails/dist/redefinir-senha.mensagem.html`
3. Modelo **Verificação de endereço de e-mail** > lápis: nome do remetente `Miolo` e o assunto de `emails/dist/verificar-email.assunto.txt` (*Confirme seu e-mail no Miolo*). A mensagem continua a do Firebase (em inglês) até o envio passar a ser por servidor.
4. Salve e **mande um e-mail de teste para você mesmo** (Gmail no celular e no computador, pelo menos). É o único jeito de ver como o console e o leitor tratam o HTML.

O console também tem um seletor de idioma do modelo. Vale testar se o português deixa o texto fixo da verificação em português enquanto o envio não sai por servidor (não foi conferido).

## Verificação com visual completo

Quando o envio sair por servidor (Cloud Functions, que pedem o plano Blaze, ou outro serviço seu), o app deixa de chamar `sendEmailVerification` e pede o envio a esse servidor. O servidor:

1. gera o link com o Admin SDK, `generateEmailVerificationLink(email, actionCodeSettings)` ([documentação](https://firebase.google.com/docs/auth/admin/email-action-links));
2. lê `emails/dist/verificar-email.html`, troca `%LINK%` pelo link e `%EMAIL%` pelo e-mail (as duas ocorrências de `%LINK%`);
3. envia com o provedor de e-mail, usando `verificar-email.txt` como versão em texto simples e `verificar-email.assunto.txt` como assunto.

A redefinição de senha pode seguir o mesmo caminho depois (`generatePasswordResetLink`), o que também permite o domínio de envio próprio.

## Decisões

- **Sem `%DISPLAY_NAME%`.** Quando a pessoa ainda não tem nome salvo, o Firebase manda vazio ou o próprio e-mail, e a saudação quebra.
- **Logo sobre o papel creme**, não sobre as faixas coloridas: o "Miolo" vermelho some sobre o vermelho e o verde.
- **Fontes:** os leitores de e-mail não carregam a Caprasimo nem a Baloo 2, então o título cai para Georgia e o texto para Trebuchet. O nome "Miolo" vem na imagem do logo.
- **Sem modo escuro próprio.** Alguns leitores (Apple Mail, Gmail) inverteriam as cores por conta; o fundo creme tende a virar escuro e o texto, claro.
- **Sem o prazo do link no texto**, porque ele é do Firebase e pode mudar.

## O que ainda não foi conferido

- Como o console trata esse HTML ao salvar (o padrão dele é HTML simples com `<p>`, então deve aceitar, mas só o teste de envio confirma).
- O visual no Outlook para Windows e no Gmail. A prévia local foi conferida no Chromium, em 700 px e 375 px de largura.
