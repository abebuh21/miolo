/** Testes de `firestore.rules`, contra o emulador: `npm run test:regras` (precisa de Java). */
module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>/regras'],
  transform: { '\\.[jt]sx?$': ['babel-jest', { presets: ['babel-preset-expo'] }] },
  // Na primeira chamada o emulador ainda está esquentando.
  testTimeout: 20_000,
};
