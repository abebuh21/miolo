// Gera os componentes react-native-svg das ilustrações de receita: `npm run icones`.
import { execSync } from 'node:child_process';
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ORIGEM = 'assets/icons/receitas';
const DESTINO = 'src/features/recipes/icons';
const GERADOS = `${DESTINO}/generated`;

process.chdir(fileURLToPath(new URL('..', import.meta.url)));

const slugs = readdirSync(ORIGEM)
  .filter((arquivo) => arquivo.endsWith('.svg'))
  .map((arquivo) => arquivo.slice(0, -'.svg'.length))
  .sort();

rmSync(GERADOS, { recursive: true, force: true });

// A versão é fixa para a saída não mudar sozinha. `--no-svgo` preserva os ids dos
// clipPath: otimizados, os 32 ícones passariam a usar o mesmo id.
execSync(
  [
    'npx --yes @svgr/cli@8.1.0',
    '--native --typescript --no-svgo --no-index',
    '--jsx-runtime automatic --filename-case kebab',
    '--svg-props aria-hidden={true}',
    `--out-dir ${GERADOS}`,
    ORIGEM,
  ].join(' '),
  { stdio: 'inherit' },
);

// Ajustes que o SVGR não faz: tira o `xmlns`, que não passa no typecheck, e esconde
// a ilustração dos leitores de tela do jeito certo em cada plataforma.
for (const slug of slugs) {
  const arquivo = `${GERADOS}/${slug}.tsx`;
  const codigo = readFileSync(arquivo, 'utf8')
    .replace(/\n\s*xmlns="[^"]*"/, '')
    .replace('aria-hidden={true}', '{...ESCONDIDO_DO_LEITOR}');
  writeFileSync(arquivo, `import { ESCONDIDO_DO_LEITOR } from '../hidden-from-reader';\n${codigo}`);
}

// O primeiro path de cada ilustração é o azulejo; as telas usam a cor dele ao redor.
const corDoAzulejo = (slug) => {
  const svg = readFileSync(`${ORIGEM}/${slug}.svg`, 'utf8');
  const cor = svg.match(/<path [^>]*fill="(#[0-9A-Fa-f]{6})"/)?.[1];
  if (!cor) throw new Error(`Não achei a cor do azulejo em ${slug}.svg`);
  return cor;
};

const emPascal = (slug) =>
  slug
    .split('-')
    .map((parte) => parte[0].toUpperCase() + parte.slice(1))
    .join('');

writeFileSync(
  `${DESTINO}/index.ts`,
  `// Arquivo gerado: não edite. Para regenerar, altere os SVGs em ${ORIGEM}
// e rode \`npm run icones\` (scripts/gerar-icones.mjs).
import type { ComponentType } from 'react';
import type { SvgProps } from 'react-native-svg';

${slugs.map((slug) => `import ${emPascal(slug)} from './generated/${slug}';`).join('\n')}

export type IconeReceita =
${slugs.map((slug) => `  | '${slug}'`).join('\n')};

export const ICONES_RECEITA: Record<IconeReceita, ComponentType<SvgProps>> = {
${slugs.map((slug) => `  '${slug}': ${emPascal(slug)},`).join('\n')}
};

/** Cor do azulejo de cada ilustração, para preencher áreas maiores que o ícone. */
export const FUNDOS_RECEITA: Record<IconeReceita, string> = {
${slugs.map((slug) => `  '${slug}': '${corDoAzulejo(slug)}',`).join('\n')}
};
`,
);

console.log(`${slugs.length} ícones gerados em ${DESTINO}.`);
