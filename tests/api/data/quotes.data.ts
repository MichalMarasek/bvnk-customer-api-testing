export type QuoteScenarioKind = 'create' | 'get' | 'list' | 'accept' | 'expiry' | 'unauth';

export interface QuoteScenario {
  name: string;
  kind: QuoteScenarioKind;
  from: string;
  to: string;
  amountIn: number;
  reference: string;
  feePrecision?: number;
  timeoutMs?: number;
}

export const quoteScenarios: QuoteScenario[] = [
  {
    name: 'create quote calculates 0.01% fee',
    kind: 'create',
    from: 'ETH',
    to: 'TRX',
    amountIn: 0.5,
    reference: 'quote-create-test',
    feePrecision: 8,
  },
  {
    name: 'GET quote by uuid returns same data',
    kind: 'get',
    from: 'TRX',
    to: 'USDT',
    amountIn: 100,
    reference: 'quote-get-test',
  },
  {
    name: 'quote list includes newly created quote',
    kind: 'list',
    from: 'TRX',
    to: 'ETH',
    amountIn: 50,
    reference: 'quote-list-test',
  },
  {
    name: 'POST quote without token returns 401',
    kind: 'unauth',
    from: 'ETH',
    to: 'TRX',
    amountIn: 1,
    reference: 'unauth-test',
  },
  {
    name: 'unaccepted quote expires after ~20s',
    kind: 'expiry',
    from: 'ETH',
    to: 'TRX',
    amountIn: 0.1,
    reference: 'quote-expiry-test',
    timeoutMs: 90_000,
  },
  {
    name: 'accept quote moves status to ACCEPTED',
    kind: 'accept',
    from: 'USDT',
    to: 'TRX',
    amountIn: 25,
    reference: 'quote-accept-test',
  },
];
