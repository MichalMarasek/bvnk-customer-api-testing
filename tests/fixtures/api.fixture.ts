/// <reference types="node" />
import { test as base } from '@playwright/test';
import { BvnkApiClient } from '../../src/api/bvnk-api-client';
import { resolveEnvironment } from '../../src/config/environment';
import type { EnvironmentConfig } from '../../src/config/environments';

type ApiFixtures = {
  apiClient: BvnkApiClient;
  environment: EnvironmentConfig;
};

export const test = base.extend<ApiFixtures>({
  environment: async ({ baseURL }, use, testInfo) => {
    const configured = resolveEnvironment();
    const environment: EnvironmentConfig = {
      ...configured,
      baseURL: baseURL ?? configured.baseURL,
    };

    testInfo.annotations.push({
      type: 'env',
      description: `${environment.name} → ${environment.baseURL}`,
    });

    await use(environment);
  },

  apiClient: async ({ request, baseURL }, use) => {
    if (!baseURL) {
      throw new Error('baseURL missing — set BVNK_ENV or BVNK_API_BASE_URL');
    }
    const client = await BvnkApiClient.createFreshAccount(request, baseURL);
    await use(client);
  },
});

export { expect } from '@playwright/test';
