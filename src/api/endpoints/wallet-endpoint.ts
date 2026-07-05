import type { Wallet } from '../../types/api.types';
import { AuthenticatedClient } from '../base/authenticated-client';

export class WalletEndpoint extends AuthenticatedClient {
  async getAll(offset = 0, maxCount = 10): Promise<Wallet[]> {
    const response = await this.request.get(`${this.baseURL}/api/wallet`, {
      headers: this.authHeaders(),
      params: { offset: String(offset), max_count: String(maxCount) },
    });
    return this.parseJson<Wallet[]>(response, 'GET /api/wallet');
  }

  async getById(walletId: number): Promise<Wallet> {
    const response = await this.request.get(`${this.baseURL}/api/wallet/${walletId}`, {
      headers: this.authHeaders(),
    });
    return this.parseJson<Wallet>(response, `GET /api/wallet/${walletId}`);
  }
}
