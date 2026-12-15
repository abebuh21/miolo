// Gera as páginas públicas dos Termos e da Política (GitHub Pages) a partir dos textos do app.
// `npm run gerar:legal` grava; com `--verificar`, só falha se houver página desatualizada.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const TEXTOS = join(RAIZ, 'src', 'features', 'legal');

const ler = (nome) => JSON.parse(readFileSync(join(TEXTOS, `${nome}.json`), 'utf8'));
const meta = ler('meta');

const escapar = (texto) =>
  texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const link = `<a href="mailto:${meta.emailDeContato}">${meta.emailDeContato}</a>`;
const comLink = (texto) => escapar(texto).replaceAll(meta.emailDeContato, link);

function dataPorExtenso(data) {
  const formato = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeZone: 'UTC' });
  return formato.format(new Date(`${data}T00:00:00Z`));
}

// Cores de `src/theme/colors.ts`.
const CSS = `
  body { margin: 0; background: #FAF2E4; color: #4A2C1F; font: 1.0625rem/1.65 system-ui, sans-serif; }
  main { max-width: 40rem; margin: 0 auto; padding: 1.5rem 1.25rem 3rem; overflow-wrap: break-word; }
  h1 { color: #A94242; font-size: 1.75rem; line-height: 1.25; }
  h2 { font-size: 1.2rem; line-height: 1.35; margin-top: 2rem; }
  a { color: #A94242; }
  li { margin-bottom: 0.5rem; }
  .nota { color: #6B4330; }`;

function pagina({ titulo, descricao, secoes }, outra) {
  const corpo = secoes.map((secao) =>
    [
      `      <h2>${escapar(secao.titulo)}</h2>`,
      ...secao.paragrafos.map((p) => `      <p>${comLink(p)}</p>`),
      ...(secao.itens
        ? ['      <ul>', ...secao.itens.map((i) => `        <li>${comLink(i)}</li>`), '      </ul>']
        : []),
    ].join('\n'),
  );

  return `<!doctype html>
<!-- Gerado por scripts/gerar-paginas-legais.mjs. Não edite à mão. -->
<html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapar(titulo)} | Miolo</title>
    <meta name="description" content="${escapar(descricao)}">
    <style>${CSS}
    </style>
  </head>
  <body>
    <main>
      <h1>${escapar(titulo)} do Miolo</h1>
      <p class="nota">Versão ${escapar(meta.versao)}, de ${dataPorExtenso(meta.dataDeAtualizacao)}. Contato: ${link}.</p>
${corpo.join('\n')}
      <p class="nota"><a href="${outra.href}">${outra.titulo}</a></p>
    </main>
  </body>
</html>
`;
}

const paginas = {
  'docs/privacidade/index.html': pagina(ler('privacidade'), {
    href: '../termos/',
    titulo: 'Termos de uso',
  }),
  'docs/termos/index.html': pagina(ler('termos'), {
    href: '../privacidade/',
    titulo: 'Política de privacidade',
  }),
};

const verificar = process.argv.includes('--verificar');
// No Windows, o Git pode devolver os arquivos com CRLF.
const semCr = (texto) => texto.replace(/\r\n/g, '\n');

for (const [caminho, html] of Object.entries(paginas)) {
  const destino = join(RAIZ, caminho);
  if (!verificar) {
    mkdirSync(dirname(destino), { recursive: true });
    writeFileSync(destino, html);
  } else if (!existsSync(destino) || semCr(readFileSync(destino, 'utf8')) !== semCr(html)) {
    console.error(`${caminho} está desatualizada. Rode: npm run gerar:legal`);
    process.exitCode = 1;
  }
}
