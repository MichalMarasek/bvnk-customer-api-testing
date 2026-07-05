import { test } from '../fixtures/api.fixture';
import { conversionTestCases } from './data/conversions.data';
import { runConversion } from '../support/conversion';

test.describe('Currency conversion E2E @smoke', () => {
  for (const testCase of conversionTestCases) {
    test(testCase.name, async ({ apiClient }) => {
      await runConversion(apiClient, {
        from: testCase.from,
        to: testCase.to,
        amountIn: testCase.amountIn,
        reference: testCase.reference,
      });
    });
  }
});
