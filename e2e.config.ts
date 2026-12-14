import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';
import { BASE_URL } from './tests/e2e/support/base-url';

export default {
  tests: 'tests/**/*.e2e.ts',
  workers: 2,
  targets: [
    { name: 'api', platform: 'node' },
    {
      name: 'chromium',
      engine: web({ connect: { cdpEndpoint: () => 'http://127.0.0.1:9222' } }),
      app: { url: BASE_URL },
    },
  ],
} satisfies E2EConfig;
