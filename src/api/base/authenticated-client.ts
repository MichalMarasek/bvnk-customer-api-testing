import type { APIRequestContext } from '@playwright/test';
import { HttpClient } from './http-client';

export abstract class AuthenticatedClient extends HttpClient {
  constructor(
    request: APIRequestContext,
    baseURL: string,
    protected readonly accessToken: string,
  ) {
    super(request, baseURL);
  }

  protected authHeaders(extra: Record<string, string> = {}): Record<string, string> {
    return {
      Authorization: `Bearer ${this.accessToken}`,
      ...extra,
    };
  }
}
