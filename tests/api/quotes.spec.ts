import { test, expect } from '../fixtures/api.fixture';
import { QUOTE_EXPIRY_SECONDS } from '../../src/config/constants';
import {
  assertAcceptedQuote,
  assertPendingQuote,
  assertQuoteExpired,
  assertQuoteStructure,
  assertServiceFee,
} from '../../src/helpers/assertions';
import { parseDecimal } from '../../src/helpers/decimal';
import { quoteScenarios } from './data/quotes.data';

test.describe('Quotes', () => {
  for (const scenario of quoteScenarios.filter((item) => item.kind === 'create')) {
    test(scenario.name, async ({ apiClient }) => {
      const payload = await apiClient.quotes.buildPayload(
        scenario.from,
        scenario.to,
        scenario.amountIn,
        scenario.reference,
      );

      const quote = await test.step('create quote', async () => {
        return apiClient.quotes.create(payload);
      });

      await test.step('verify quote', async () => {
        assertPendingQuote(quote, scenario.from, scenario.to, scenario.amountIn);
        expect(parseDecimal(quote.fee), '0.01% fee').toBeCloseTo(
          scenario.amountIn * 0.0001,
          scenario.feePrecision ?? 8,
        );
        expect(quote.acceptanceExpiryDate, 'expiry in future').toBeGreaterThan(
          Math.floor(Date.now() / 1000),
        );
      });
    });
  }

  for (const scenario of quoteScenarios.filter((item) => item.kind === 'get')) {
    test(scenario.name, async ({ apiClient }) => {
      const payload = await apiClient.quotes.buildPayload(
        scenario.from,
        scenario.to,
        scenario.amountIn,
        scenario.reference,
      );
      const created = await apiClient.quotes.create(payload);
      const fetched = await apiClient.quotes.getByUuid(created.uuid);

      expect(fetched.uuid).toBe(created.uuid);
      expect(fetched.amountIn).toBe(created.amountIn);
      expect(fetched.amountOut).toBe(created.amountOut);
    });
  }

  for (const scenario of quoteScenarios.filter((item) => item.kind === 'list')) {
    test(scenario.name, async ({ apiClient }) => {
      const payload = await apiClient.quotes.buildPayload(
        scenario.from,
        scenario.to,
        scenario.amountIn,
        scenario.reference,
      );
      const created = await apiClient.quotes.create(payload);
      const quotes = await apiClient.quotes.getAll();

      expect(quotes.some((q) => q.uuid === created.uuid), 'quote in list').toBe(true);
    });
  }

  for (const scenario of quoteScenarios.filter((item) => item.kind === 'unauth')) {
    test(scenario.name, async ({ request, baseURL, apiClient }) => {
      const payload = await apiClient.quotes.buildPayload(
        scenario.from,
        scenario.to,
        scenario.amountIn,
        scenario.reference,
      );

      const response = await request.post(`${baseURL}/api/v1/quote`, { data: payload });
      expect(response.status(), '401 unauthorized').toBe(401);
    });
  }

  test('unaccepted quote expires after ~20s', async ({ apiClient }) => {
    const scenario = quoteScenarios.find((item) => item.kind === 'expiry')!;
    test.setTimeout(scenario.timeoutMs!);

    const payload = await apiClient.quotes.buildPayload(
      scenario.from,
      scenario.to,
      scenario.amountIn,
      scenario.reference,
    );
    const quote = await apiClient.quotes.create(payload);

    assertQuoteStructure(quote);
    const createdAt = Math.floor(Date.now() / 1000);
    expect(
      quote.acceptanceExpiryDate - createdAt,
      `expiry within ${QUOTE_EXPIRY_SECONDS}s`,
    ).toBeLessThanOrEqual(QUOTE_EXPIRY_SECONDS + 2);

    // +3s buffer — see NOTES.md
    await test.step(`wait ${QUOTE_EXPIRY_SECONDS + 3}s`, async () => {
      await new Promise((resolve) => setTimeout(resolve, (QUOTE_EXPIRY_SECONDS + 3) * 1000));
    });

    const expired = await apiClient.quotes.getByUuid(quote.uuid);
    assertQuoteExpired(expired);
  });

  for (const scenario of quoteScenarios.filter((item) => item.kind === 'accept')) {
    test(scenario.name, async ({ apiClient }) => {
      const payload = await apiClient.quotes.buildPayload(
        scenario.from,
        scenario.to,
        scenario.amountIn,
        scenario.reference,
      );
      const quote = await apiClient.quotes.create(payload);
      const accepted = await apiClient.quotes.accept(quote.uuid);

      expect(accepted.uuid).toBe(quote.uuid);
      assertAcceptedQuote(accepted);
    });
  }
});
