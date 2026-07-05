import type { APIRequestContext, APIResponse } from '@playwright/test';

export abstract class HttpClient {
  constructor(
    protected readonly request: APIRequestContext,
    protected readonly baseURL: string,
  ) {}

  protected async parseJson<T>(
    response: APIResponse,
    label: string,
    expectedStatuses: number[] = [200],
  ): Promise<T> {
    if (!expectedStatuses.includes(response.status())) {
      throw new Error(
        `${label} failed with ${response.status()}: ${await response.text()}`,
      );
    }
    return (await response.json()) as T;
  }
}
