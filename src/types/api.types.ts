export interface InitResponse {
  access_token: string;
  token_type: string;
  expiry: number;
}

export interface EchoResponse {
  auth_token_expiry_time: string;
  request_payload: unknown;
}

export interface HealthMetrics {
  uptime: string;
  approximate_db_size: string;
  total_authenticated_requests: number;
}

export interface Currency {
  id: number;
  code: string;
  fiat: boolean;
  name: string;
}

export interface Wallet {
  id: number;
  description: string;
  currency: Currency;
  balance: string;
  available: string;
  status: string;
}

export interface QuoteRequest {
  from: string;
  to: string;
  fromWallet: number;
  toWallet: number;
  useMaximum: boolean;
  useMinimum: boolean;
  reference: string;
  amountIn?: number | string | null;
  amountOut?: number | string | null;
  payInMethod: string;
  payOutMethod: string;
}

export interface Quote {
  id: number;
  from: string;
  to: string;
  amountIn: string;
  amountDue: string;
  amountOut: string;
  price: string;
  quoteStatus: string;
  paymentStatus: string;
  acceptanceExpiryDate: number;
  acceptanceDate: number | null;
  uuid: string;
  fee: string;
  processingFee: string;
  type: string;
  netPrice: string;
  grossPrice: string;
  amountInGross: string;
  amountInNet: string;
  dateCreated: number;
  lastUpdated: number;
}

export interface ValidationErrorDetail {
  loc: (string | number)[];
  msg: string;
  type: string;
}

export interface HttpValidationError {
  detail: ValidationErrorDetail[];
}

export interface ConversionSpec {
  from: string;
  to: string;
  amountIn: number;
  reference?: string;
}

export interface ConversionResult {
  quote: Quote;
  acceptedQuote: Quote;
  balancesBefore: Record<string, string>;
  balancesAfter: Record<string, string>;
  fromWalletId: number;
  toWalletId: number;
}
