import { expect } from '@playwright/test';
import type { Quote, Wallet } from '../types/api.types';
import {
  ACCEPTED_QUOTE_STATUS,
  EXPIRED_QUOTE_STATUSES,
  OPEN_QUOTE_STATUS,
} from '../config/simulator-status';
import { calculateServiceFee, isWithinTolerance, parseDecimal } from './decimal';

export function walletBalancesByCurrency(wallets: Wallet[]): Record<string, string> {
  return Object.fromEntries(wallets.map((wallet) => [wallet.currency.code, wallet.available]));
}

export function findWalletByCurrency(wallets: Wallet[], currencyCode: string): Wallet {
  const wallet = wallets.find((item) => item.currency.code === currencyCode);
  if (!wallet) {
    throw new Error(`No ${currencyCode} wallet on account`);
  }
  return wallet;
}

export function assertQuoteStructure(quote: Quote): void {
  expect(quote.uuid, 'quote uuid').toMatch(
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
  );
  expect(parseDecimal(quote.amountIn), 'amountIn > 0').toBeGreaterThan(0);
  expect(parseDecimal(quote.amountOut), 'amountOut > 0').toBeGreaterThan(0);
  expect(parseDecimal(quote.price), 'price > 0').toBeGreaterThan(0);
}

export function assertPendingQuote(quote: Quote, from: string, to: string, amountIn: number): void {
  assertQuoteStructure(quote);
  expect(quote.from, 'source currency').toBe(from);
  expect(quote.to, 'destination currency').toBe(to);
  expect(parseDecimal(quote.amountIn), 'amountIn').toBeCloseTo(amountIn, 5);
  expect(quote.quoteStatus, 'open quote status').toBe(OPEN_QUOTE_STATUS);
}

export function assertAcceptedQuote(quote: Quote): void {
  expect(quote.quoteStatus, 'accepted quote status').toBe(ACCEPTED_QUOTE_STATUS);
  expect(quote.acceptanceDate, 'acceptanceDate set').not.toBeNull();
}

export function assertServiceFee(quote: Quote, amountIn: number): void {
  const expectedFee = calculateServiceFee(amountIn);
  const actualFee = parseDecimal(quote.fee);
  const tolerance = Math.max(expectedFee * 0.05, 0.000001);
  expect(
    isWithinTolerance(actualFee, expectedFee, tolerance),
    `fee ~0.01% of ${amountIn} (got ${actualFee}, expected ~${expectedFee})`,
  ).toBe(true);
}

export function assertBalanceDecreased(
  before: string,
  after: string,
  decreaseAmount: number,
  tolerance = 0.0001,
  label = 'source',
): void {
  const delta = parseDecimal(before) - parseDecimal(after);
  expect(
    isWithinTolerance(delta, decreaseAmount, tolerance),
    `${label} debited ${decreaseAmount} (was ${before}, now ${after})`,
  ).toBe(true);
}

export function assertBalanceIncreased(
  before: string,
  after: string,
  increaseAmount: number,
  tolerance = 0.01,
  label = 'destination',
): void {
  const delta = parseDecimal(after) - parseDecimal(before);
  expect(
    isWithinTolerance(delta, increaseAmount, tolerance),
    `${label} credited ${increaseAmount} (was ${before}, now ${after})`,
  ).toBe(true);
}

export function assertConversionBalances(
  balancesBefore: Record<string, string>,
  balancesAfter: Record<string, string>,
  from: string,
  to: string,
  amountIn: number,
  amountOut: string,
): void {
  assertBalanceDecreased(balancesBefore[from], balancesAfter[from], amountIn, 0.0001, from);
  assertBalanceIncreased(balancesBefore[to], balancesAfter[to], parseDecimal(amountOut), 0.01, to);
}

export function assertQuoteExpired(quote: Quote): void {
  expect(
    EXPIRED_QUOTE_STATUSES as readonly string[],
    `expired quote status (got ${quote.quoteStatus})`,
  ).toContain(quote.quoteStatus.toUpperCase());
}
