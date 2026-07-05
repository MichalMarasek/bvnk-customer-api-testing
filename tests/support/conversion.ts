import { test } from '../fixtures/api.fixture';
import type { BvnkApiClient } from '../../src/api/bvnk-api-client';
import type { ConversionResult, ConversionSpec } from '../../src/types/api.types';
import {
  assertAcceptedQuote,
  assertConversionBalances,
  assertPendingQuote,
  assertServiceFee,
  findWalletByCurrency,
  walletBalancesByCurrency,
} from '../../src/helpers/assertions';
import { waitForQuotePayment } from '../../src/helpers/wait-for-payment';

export async function runConversion(
  apiClient: BvnkApiClient,
  spec: ConversionSpec,
): Promise<ConversionResult> {
  const label = `${spec.amountIn} ${spec.from} → ${spec.to}`;

  const walletList = await test.step(`get wallets before ${label}`, async () => {
    return apiClient.wallets.getAll();
  });

  const fromWallet = findWalletByCurrency(walletList, spec.from);
  const toWallet = findWalletByCurrency(walletList, spec.to);
  const balancesBefore = walletBalancesByCurrency(walletList);

  const quote = await test.step(`create quote: ${label}`, async () => {
    const created = await apiClient.quotes.create({
      from: spec.from,
      to: spec.to,
      fromWallet: fromWallet.id,
      toWallet: toWallet.id,
      useMaximum: false,
      useMinimum: false,
      reference: spec.reference ?? `e2e-${spec.from}-to-${spec.to}`,
      amountIn: spec.amountIn,
      payInMethod: 'wallet',
      payOutMethod: 'wallet',
    });

    assertPendingQuote(created, spec.from, spec.to, spec.amountIn);
    assertServiceFee(created, spec.amountIn);
    return created;
  });

  await test.step('accept quote', async () => {
    const accepted = await apiClient.quotes.accept(quote.uuid);
    assertAcceptedQuote(accepted);
  });

  const settledQuote = await test.step('wait for payment to settle', async () => {
    return waitForQuotePayment(apiClient.quotes, quote.uuid);
  });

  const balancesAfter = await test.step('get wallets after settlement', async () => {
    return walletBalancesByCurrency(await apiClient.wallets.getAll());
  });

  await test.step('check wallet balances', async () => {
    assertConversionBalances(
      balancesBefore,
      balancesAfter,
      spec.from,
      spec.to,
      spec.amountIn,
      settledQuote.amountOut,
    );
  });

  return {
    quote,
    acceptedQuote: settledQuote,
    balancesBefore,
    balancesAfter,
    fromWalletId: fromWallet.id,
    toWalletId: toWallet.id,
  };
}
