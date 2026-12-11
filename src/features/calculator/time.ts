/** "45 min", "1 hora", "2 horas", "2 h 30 min". */
export function formatarTempoTotal(min: number): string {
  if (min < 60) return `${min} min`;

  const horas = Math.floor(min / 60);
  const resto = min % 60;
  if (resto === 0) return horas === 1 ? '1 hora' : `${horas} horas`;
  return `${horas} h ${resto} min`;
}
