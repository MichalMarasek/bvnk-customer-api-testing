import type { HealthMetrics } from '../../types/api.types';
import { HttpClient } from '../base/http-client';

export class HealthEndpoint extends HttpClient {
  async getMetrics(): Promise<HealthMetrics> {
    const response = await this.request.get(`${this.baseURL}/health`);
    return this.parseJson<HealthMetrics>(response, 'GET /health');
  }
}
