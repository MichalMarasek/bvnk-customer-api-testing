import { test, expect } from '../fixtures/api.fixture';
import { DEFAULT_WALLET_BALANCES, EXPECTED_CURRENCIES } from '../../src/config/constants';
import { parseDecimal } from '../../src/helpers/decimal';

test.describe('Wallets', () => {
  test('new account has ETH, TRX, USDT with default balances', async ({ apiClient }) => {
    const wallets = await test.step('GET /api/wallet', async () => {
      return apiClient.wallets.getAll();
    });

    expect(wallets.length).toBe(EXPECTED_CURRENCIES.length);

    for (const currency of EXPECTED_CURRENCIES) {
      const wallet = wallets.find((item) => item.currency.code === currency);
      expect(wallet, `${currency} wallet exists`).toBeDefined();
      expect(wallet!.available).toBe(DEFAULT_WALLET_BALANCES[currency]);
      expect(parseDecimal(wallet!.balance)).toBeGreaterThan(0);
    }
  });

  test('GET /api/wallet/{id} matches list entry for ETH', async ({ apiClient }) => {
    const wallets = await apiClient.wallets.getAll();
    const fromList = wallets.find((wallet) => wallet.currency.code === 'ETH');
    expect(fromList).toBeDefined();

    const wallet = await test.step('GET /api/wallet/{id}', async () => {
      return apiClient.wallets.getById(fromList!.id);
    });

    expect(wallet.id).toBe(fromList!.id);
    expect(wallet.available).toBe(fromList!.available);
    expect(wallet.balance).toBe(fromList!.balance);
  });

  test('wallet list pagination returns different pages', async ({ apiClient }) => {
    const firstPage = await apiClient.wallets.getAll(0, 1);
    const secondPage = await apiClient.wallets.getAll(1, 1);

    expect(firstPage).toHaveLength(1);
    expect(secondPage).toHaveLength(1);
    expect(firstPage[0].id).not.toBe(secondPage[0].id);
  });

  test('unknown wallet id returns 404 or 422', async ({ request, baseURL, apiClient }) => {
    const response = await request.get(`${baseURL}/api/wallet/999999`, {
      headers: { Authorization: `Bearer ${apiClient.token}` },
    });

    expect([404, 422]).toContain(response.status());
  });
});
