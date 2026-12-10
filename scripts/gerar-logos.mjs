// Gera os componentes react-native-svg das logos: `npm run logos`.
import { execSync } from 'node:child_process';
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ORIGEM = 'assets/brand';
const GERADOS = 'src/components/brand/generated';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));

rmSync(GERADOS, { recursive: true, force: true });

// `--no-svgo` mantém o desenho e os ids dos clipPath como vieram do Figma.
execSync(
  [
    'npx --yes @svgr/cli@8.1.0',
    '--native --typescript --no-svgo --no-index',
    '--jsx-runtime automatic --filename-case kebab',
    `--out-dir ${GERADOS}`,
    ORIGEM,
  ].join(' '),
  { stdio: 'inherit' },
);

// O SVGR mantém o `xmlns`, que não passa no typecheck.
for (const arquivo of readdirSync(GERADOS)) {
  const caminho = `${GERADOS}/${arquivo}`;
  writeFileSync(caminho, readFileSync(caminho, 'utf8').replace(/\n\s*xmlns="[^"]*"/, ''));
}
