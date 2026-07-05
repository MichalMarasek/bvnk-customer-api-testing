import { SETTLED_PAYMENT_STATUS } from '../config/simulator-status';
import type { Quote } from '../types/api.types';
import type { QuoteEndpoint } from '../api/endpoints/quote-endpoint';

const PAYMENT_FAILURE_STATUSES = ['FAILED', 'CANCELLED', 'CANCELED', 'EXPIRED'];

export async function waitForQuotePayment(
  quotes: QuoteEndpoint,
  quoteUuid: string,
  options: { timeoutMs?: number; pollIntervalMs?: number } = {},
): Promise<Quote> {
  const timeoutMs = options.timeoutMs ?? 30_000;
  const pollIntervalMs = options.pollIntervalMs ?? 500;
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    const quote = await quotes.getByUuid(quoteUuid);
    const paymentStatus = quote.paymentStatus.toUpperCase();

    if (paymentStatus === SETTLED_PAYMENT_STATUS) {
      return quote;
    }

    if (PAYMENT_FAILURE_STATUSES.includes(paymentStatus)) {
      throw new Error(`Quote ${quoteUuid} payment failed: ${quote.paymentStatus}`);
    }

    await new Promise((resolve) => setTimeout(resolve, pollIntervalMs));
  }

  throw new Error(`Timed out waiting for quote ${quoteUuid} payment (>${timeoutMs}ms)`);
}
