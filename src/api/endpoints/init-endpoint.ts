import type { APIRequestContext } from '@playwright/test';
import type { InitResponse } from '../../types/api.types';
import { HttpClient } from '../base/http-client';

export class InitEndpoint extends HttpClient {
  static async createAccount(
    request: APIRequestContext,
    baseURL: string,
  ): Promise<InitResponse> {
    const client = new InitEndpoint(request, baseURL);
    return client.init();
  }

  async init(): Promise<InitResponse> {
    const response = await this.request.get(`${this.baseURL}/init`);
    return this.parseJson<InitResponse>(response, 'GET /init');
  }
}
