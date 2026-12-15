#!/usr/bin/env node
// Gera os e-mails do Miolo a partir de src/layout.html e src/emails.mjs.
//   node emails/build.mjs            escreve emails/dist/*.html e *.txt
//   node emails/build.mjs --check    só confere (para o CI), sem escrever
//   EMAIL_IMG_BASE=https://... node emails/build.mjs   muda o endereço público das imagens
// Também escreve emails/.preview/*.html, com dados de exemplo e as imagens do disco.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { emails, paragrafo } from './src/emails.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const IMG_BASE = (
  process.env.EMAIL_IMG_BASE ?? 'https://miolo-caderno-de-receitas-app.web.app/email'
).replace(/\/$/, '');
const soConferir = process.argv.includes('--check');

const MARCADORES_FIREBASE = new Set(['%LINK%', '%EMAIL%', '%APP_NAME%', '%DISPLAY_NAME%', '%NEW_EMAIL%']);

function montar(layout, e) {
  return layout
    .replaceAll('{{PREHEADER}}', e.preheader)
    .replaceAll('{{HERO_BG}}', e.heroBg)
    .replaceAll('{{HERO_IMG}}', e.heroImg)
    .replaceAll('{{HERO_ALT}}', e.heroAlt)
    .replaceAll('{{TITULO}}', e.titulo)
    .replaceAll('{{PARAGRAFOS}}', e.paragrafos.map(paragrafo).join('\n'))
    .replaceAll('{{BOTAO}}', e.botao)
    .replaceAll('{{AVISO}}', e.aviso);
}

const semTags = (s) => s.replace(/<[^>]+>/g, '');

function texto(e) {
  return [
    e.titulo,
    '',
    ...e.paragrafos.map(semTags),
    '',
    e.texto.acao,
    '%LINK%',
    '',
    semTags(e.aviso),
    '',
    'Miolo · seu caderno de receitas',
    'Este e-mail foi enviado para %EMAIL%.',
    '',
  ].join('\n');
}

function completo(fragmento, e, base) {
  const html = fragmento.replaceAll('{{IMG}}', base);
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<title>${e.assunto}</title>
</head>
<body style="margin:0;padding:0;background-color:#FAF2E4;">
${html}</body>
</html>
`;
}

function conferir(nome, html) {
  const erros = [];
  if (/\{\{[A-Z_]+\}\}/.test(html.replaceAll('{{IMG}}', ''))) erros.push('sobrou {{marcador}} sem trocar');
  if (/<style|<link|<script/i.test(html)) erros.push('só CSS inline (nada de <style>, <link> ou <script>)');
  if (!html.includes('%LINK%')) erros.push('falta %LINK%');
  for (const m of html.match(/%[A-Z_]+%/g) ?? []) {
    if (!MARCADORES_FIREBASE.has(m)) erros.push(`marcador desconhecido ${m}`);
  }
  if (html.includes('%DISPLAY_NAME%')) erros.push('não use %DISPLAY_NAME% (pode vir vazio)');
  for (const img of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="[^"]+"/.test(img[0])) erros.push('imagem sem alt');
  }
  return erros.map((x) => `${nome}: ${x}`);
}

const layout = await readFile(join(aqui, 'src/layout.html'), 'utf8');
const problemas = [];

for (const e of emails) {
  const fragmento = montar(layout, e);
  problemas.push(...conferir(e.arquivo, fragmento));
  if (soConferir) continue;

  const dist = join(aqui, 'dist');
  const previa = join(aqui, '.preview');
  await mkdir(dist, { recursive: true });
  await mkdir(previa, { recursive: true });

  // Só o miolo da mensagem: é o que se cola no campo "Mensagem" do console.
  await writeFile(join(dist, `${e.arquivo}.mensagem.html`), fragmento.replaceAll('{{IMG}}', IMG_BASE));
  // Documento inteiro: para quando o envio sair por servidor.
  await writeFile(join(dist, `${e.arquivo}.html`), completo(fragmento, e, IMG_BASE));
  await writeFile(join(dist, `${e.arquivo}.txt`), texto(e));
  await writeFile(join(dist, `${e.arquivo}.assunto.txt`), `${e.assunto}\n`);

  const exemplo = completo(fragmento, e, '../hosting/email')
    .replaceAll('%LINK%', 'https://miolo-caderno-de-receitas-app.firebaseapp.com/__/auth/action?mode=exemplo&oobCode=ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&apiKey=exemplo&lang=pt-BR')
    .replaceAll('%EMAIL%', 'ana@exemplo.com')
    .replaceAll('%APP_NAME%', 'Miolo');
  await writeFile(join(previa, `${e.arquivo}.html`), exemplo);
}

if (problemas.length) {
  console.error(problemas.join('\n'));
  process.exit(1);
}
console.log(soConferir ? 'E-mails conferidos.' : `E-mails gerados em emails/dist (imagens em ${IMG_BASE}).`);
