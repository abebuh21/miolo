import { formatarTempoTotal } from '../time';

it.each([
  [45, '45 min'],
  [59, '59 min'],
  [60, '1 hora'],
  [120, '2 horas'],
  [150, '2 h 30 min'],
  [61, '1 h 1 min'],
])('%p minutos = %s', (minutos, esperado) => {
  expect(formatarTempoTotal(minutos)).toBe(esperado);
});
