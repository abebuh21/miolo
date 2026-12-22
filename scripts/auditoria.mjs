// Auditoria das dependências do app (o que o CI roda no lugar de `npm audit` puro).
//
// Falha em qualquer alerta ALTO ou CRÍTICO nas dependências de produção, exceto os
// da lista abaixo. Cada exceção tem motivo e data de revisão: depois da data, o
// script volta a falhar, para a decisão ser revista em vez de esquecida.
//
// Uso: node scripts/auditoria.mjs

import { execFileSync } from 'node:child_process';

const EXCECOES = [
  {
    id: 'GHSA-42h4-gpjh-8xhf',
    pacote: 'domutils',
    motivo:
      'Consumo excessivo de CPU em documentos HTML muito aninhados. O pacote chega pelo ' +
      'react-native-svg (css-select) e só trata os SVGs do próprio app, que são fixos e ' +
      'não vêm de usuário. A correção (domutils 4.1.2) quebra o css-select 5, que ainda ' +
      'não a acompanhou, então não dá para forçá-la com `overrides`.',
    revisar: '2027-02-28',
  },
  {
    id: 'GHSA-67qx-9g9r-35qr',
    pacote: 'domutils',
    motivo:
      'Itens aninhados em feeds (RSS/Atom) multiplicam objetos em getFeed(). O app não lê ' +
      'feeds, e o pacote é o mesmo da exceção acima (react-native-svg → css-select).',
    revisar: '2027-02-28',
  },
];

const GRAVES = new Set(['high', 'critical']);

function rodarAudit() {
  try {
    return execFileSync('npm', ['audit', '--omit=dev', '--json'], {
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
      shell: process.platform === 'win32',
    });
  } catch (erro) {
    // `npm audit` sai com código 1 quando acha alertas; o JSON continua na saída.
    if (erro.stdout) return erro.stdout;
    throw erro;
  }
}

const relatorio = JSON.parse(rodarAudit());
if (relatorio.error) {
  console.error(`Não foi possível auditar: ${relatorio.error.summary ?? 'erro do npm audit'}`);
  process.exit(1);
}

const hoje = new Date().toISOString().slice(0, 10);
const ghsa = (url) => String(url ?? '').split('/').pop();
const encontrados = new Map();

for (const vulnerabilidade of Object.values(relatorio.vulnerabilities ?? {})) {
  for (const via of vulnerabilidade.via) {
    if (typeof via === 'string' || !GRAVES.has(via.severity)) continue;
    encontrados.set(ghsa(via.url), { pacote: via.name, titulo: via.title, severidade: via.severity });
  }
}

const novos = [];
const toleradas = [];
const vencidas = [];

for (const [id, alerta] of encontrados) {
  const excecao = EXCECOES.find((e) => e.id === id);
  if (!excecao) novos.push({ id, ...alerta });
  else if (excecao.revisar < hoje) vencidas.push({ id, ...alerta, revisar: excecao.revisar });
  else toleradas.push({ id, ...alerta, revisar: excecao.revisar });
}

for (const t of toleradas) {
  console.log(`Alerta tolerado (rever até ${t.revisar}): ${t.pacote} ${t.id}`);
}

if (novos.length || vencidas.length) {
  for (const n of novos) {
    console.error(`Alerta ${n.severidade} novo em ${n.pacote}: ${n.titulo} (${n.id})`);
  }
  for (const v of vencidas) {
    console.error(`Exceção vencida em ${v.revisar}: ${v.pacote} ${v.id}. Reveja em scripts/auditoria.mjs.`);
  }
  process.exit(1);
}

console.log('Auditoria ok: nenhum alerta alto ou crítico fora da lista de exceções.');
