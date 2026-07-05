export interface ConversionTestCase {
  name: string;
  from: string;
  to: string;
  amountIn: number;
  reference: string;
}

export const conversionTestCases: ConversionTestCase[] = [
  {
    name: '1 ETH → TRX happy path',
    from: 'ETH',
    to: 'TRX',
    amountIn: 1,
    reference: 'e2e-eth-to-trx',
  },
  {
    name: '420 TRX → USDT',
    from: 'TRX',
    to: 'USDT',
    amountIn: 420,
    reference: 'e2e-trx-to-usdt',
  },
  {
    name: '987 TRX → ETH',
    from: 'TRX',
    to: 'ETH',
    amountIn: 987,
    reference: 'e2e-trx-to-eth',
  },
];
