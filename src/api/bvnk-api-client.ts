import type { APIRequestContext } from '@playwright/test';
import { EchoEndpoint } from './endpoints/echo-endpoint';
import { HealthEndpoint } from './endpoints/health-endpoint';
import { InitEndpoint } from './endpoints/init-endpoint';
import { QuoteEndpoint } from './endpoints/quote-endpoint';
import { WalletEndpoint } from './endpoints/wallet-endpoint';

export class BvnkApiClient {
  readonly echo: EchoEndpoint;
  readonly wallets: WalletEndpoint;
  readonly quotes: QuoteEndpoint;
  readonly health: HealthEndpoint;

  private constructor(
    request: APIRequestContext,
    baseURL: string,
    private readonly accessToken: string,
  ) {
    this.echo = new EchoEndpoint(request, baseURL, accessToken);
    this.wallets = new WalletEndpoint(request, baseURL, accessToken);
    this.quotes = new QuoteEndpoint(request, baseURL, accessToken, this.wallets);
    this.health = new HealthEndpoint(request, baseURL);
  }

  static async createFreshAccount(
    request: APIRequestContext,
    baseURL: string,
  ): Promise<BvnkApiClient> {
    const init = await InitEndpoint.createAccount(request, baseURL);
    return new BvnkApiClient(request, baseURL, init.access_token);
  }

  get token(): string {
    return this.accessToken;
  }
}
