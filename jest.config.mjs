/**
 * Jest configuration (ESM).
 *
 * The project is ESM (`"type": "module"` in package.json) because
 * @actions/core >=3 and the rest of the toolkit are pure ESM.
 *
 * `.ts` files are transformed by `jest-transform.cjs` (Node's native
 * `module.stripTypeScriptTypes()`) instead of ts-jest, which does not
 * support TypeScript 7. Type-checking is done by `npm run build` (tsc).
 *
 *   - `extensionsToTreatAsEsm` marks .ts as ESM (the strip output stays ESM),
 *   - the moduleNameMapper strips the mandatory `.js` extension from relative
 *     specifiers so the TypeScript source (`./foo.ts`) is resolved.
 *
 * Run with `--experimental-vm-modules` (set in the `test` script) so Node's VM
 * can evaluate the ES modules.
 *
 * @type {import('jest').Config}
 */
export default {
  clearMocks: true,
  moduleFileExtensions: ['js', 'ts'],
  testEnvironment: 'node',
  testMatch: ['**/*.test.ts'],
  extensionsToTreatAsEsm: ['.ts'],
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1'
  },
  transform: {
    '^.+\\.ts$': '<rootDir>/jest-transform.cjs'
  },
  verbose: true
};
