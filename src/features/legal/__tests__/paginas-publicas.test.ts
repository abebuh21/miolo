/**
 * @jest-environment node
 */
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

it('as páginas de docs/ estão em dia com os textos', () => {
  const script = join(process.cwd(), 'scripts', 'gerar-paginas-legais.mjs');

  expect(() =>
    execFileSync(process.execPath, [script, '--verificar'], { stdio: 'pipe' }),
  ).not.toThrow();
});
