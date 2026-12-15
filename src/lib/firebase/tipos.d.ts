// A função existe na versão React Native do SDK (é a que o Metro carrega), mas os tipos que o
// TypeScript lê são os da web. Problema conhecido do firebase-js-sdk.
import type { Persistence, ReactNativeAsyncStorage } from 'firebase/auth';

declare module 'firebase/auth' {
  export function getReactNativePersistence(storage: ReactNativeAsyncStorage): Persistence;
}
