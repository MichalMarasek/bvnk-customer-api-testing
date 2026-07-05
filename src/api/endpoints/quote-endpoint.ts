import type { APIRequestContext } from '@playwright/test';
import type { Quote, QuoteRequest } from '../../types/api.types';
import { findWalletByCurrency } from '../../helpers/assertions';
import { AuthenticatedClient } from '../base/authenticated-client';
import type { WalletEndpoint } from './wallet-endpoint';

export class QuoteEndpoint extends AuthenticatedClient {
  constructor(
    request: APIRequestContext,
    baseURL: string,
    accessToken: string,
    private readonly wallets: WalletEndpoint,
  ) {
    super(request, baseURL, accessToken);
  }

  async getAll(): Promise<Quote[]> {
    const response = await this.request.get(`${this.baseURL}/api/v1/quote`, {
      headers: this.authHeaders(),
    });
    return this.parseJson<Quote[]>(response, 'GET /api/v1/quote');
  }

  async create(payload: QuoteRequest): Promise<Quote> {
    const response = await this.request.post(`${this.baseURL}/api/v1/quote`, {
      headers: this.authHeaders({ 'Content-Type': 'application/json' }),
      data: payload,
    });
    return this.parseJson<Quote>(response, 'POST /api/v1/quote', [201]);
  }

  async getByUuid(quoteUuid: string): Promise<Quote> {
    const response = await this.request.get(`${this.baseURL}/api/v1/quote/${quoteUuid}`, {
      headers: this.authHeaders(),
    });
    return this.parseJson<Quote>(response, `GET /api/v1/quote/${quoteUuid}`);
  }

  async accept(quoteUuid: string): Promise<Quote> {
    const response = await this.request.put(
      `${this.baseURL}/api/v1/quote/accept/${quoteUuid}`,
      { headers: this.authHeaders() },
    );
    return this.parseJson<Quote>(response, `PUT /api/v1/quote/accept/${quoteUuid}`);
  }

  async buildPayload(
    from: string,
    to: string,
    amountIn: number,
    reference = 'test-quote',
  ): Promise<QuoteRequest> {
    const walletList = await this.wallets.getAll();
    const fromWallet = findWalletByCurrency(walletList, from);
    const toWallet = findWalletByCurrency(walletList, to);

    return {
      from,
      to,
      fromWallet: fromWallet.id,
      toWallet: toWallet.id,
      useMaximum: false,
      useMinimum: false,
      reference,
      amountIn,
      payInMethod: 'wallet',
      payOutMethod: 'wallet',
    };
  }
}
