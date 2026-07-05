export const SERVICE_FEE_RATE = 0.0001; // 0.01%

export const QUOTE_EXPIRY_SECONDS = 20;

export const DEFAULT_WALLET_BALANCES: Record<string, string> = {
  ETH: '3.70000',
  TRX: '46500.00',
  USDT: '10400.00',
};

export const EXPECTED_CURRENCIES = ['ETH', 'TRX', 'USDT'] as const;

export type CurrencyCode = (typeof EXPECTED_CURRENCIES)[number];
