/// <reference types="node" />
// O `expo-crypto` é nativo. Nos testes, o UUID vem do Node.
import { randomUUID as uuidDoNode } from 'node:crypto';

export const randomUUID = jest.fn(() => uuidDoNode());
