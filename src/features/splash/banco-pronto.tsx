import { useEffect } from 'react';

/** Fica dentro do `SQLiteProvider`: só monta depois das migrações, então avisa que o banco está pronto. */
export function SinalDoBanco({ onPronto }: { onPronto: () => void }) {
  useEffect(() => {
    onPronto();
  }, [onPronto]);

  return null;
}
