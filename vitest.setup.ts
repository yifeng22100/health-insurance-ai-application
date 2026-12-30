import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Not using vitest's `globals: true`, so Testing Library can't auto-detect
// a global `afterEach` to register its own cleanup — do it explicitly.
afterEach(cleanup);
