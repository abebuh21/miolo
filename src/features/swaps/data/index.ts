import type { Troca } from '../types';
import dados from './trocas.json';

// O TypeScript lê as categorias do JSON como texto livre; o teste de integridade as confere.
export const TROCAS = dados as Troca[];
