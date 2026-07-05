import { test, expect } from '../fixtures/api.fixture';
import { BvnkApiClient } from '../../src/api/bvnk-api-client';

test.describe('Health', () => {
  test('GET /health returns basic metrics', async ({ request, baseURL }) => {
    const response = await request.get(`${baseURL}/health`);
    expect(response.ok()).toBe(true);

    const health = await response.json();
    expect(health.uptime).toBeTruthy();
    expect(health.approximate_db_size).toBeTruthy();
    expect(typeof health.total_authenticated_requests).toBe('number');
  });
});

test.describe('Init account lifecycle', () => {
  test('/init gives each account a unique token', async ({ request, baseURL }) => {
    const first = await BvnkApiClient.createFreshAccount(request, baseURL);
    const second = await BvnkApiClient.createFreshAccount(request, baseURL);

    expect(first.token).not.toBe(second.token);

    const firstWallets = await first.wallets.getAll();
    const secondWallets = await second.wallets.getAll();
    expect(firstWallets[0].available).toBe(secondWallets[0].available);
  });
});
