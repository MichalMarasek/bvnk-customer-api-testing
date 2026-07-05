import type { EchoResponse } from '../../types/api.types';
import { AuthenticatedClient } from '../base/authenticated-client';

export class EchoEndpoint extends AuthenticatedClient {
  async echo(body: unknown = {}): Promise<EchoResponse> {
    const response = await this.request.post(`${this.baseURL}/echo`, {
      headers: this.authHeaders({ 'Content-Type': 'application/json' }),
      data: body,
    });
    return this.parseJson<EchoResponse>(response, 'POST /echo');
  }
}
