import { test, expect } from '../fixtures/api.fixture';
import { unauthorizedRequests } from './data/authentication.data';

test.describe('Authentication', () => {
  test('POST /echo echoes body and returns token expiry', async ({ apiClient }) => {
    const payload = { message: 'hello-bvnk', nested: { value: 42 } };

    const echo = await test.step('call /echo', async () => {
      return apiClient.echo.echo(payload);
    });

    await test.step('check response', async () => {
      expect(echo.auth_token_expiry_time, 'expiry present').toBeTruthy();
      expect(new Date(echo.auth_token_expiry_time).toString(), 'valid expiry date').not.toBe(
        'Invalid Date',
      );
      expect(echo.request_payload, 'body echoed back').toEqual(payload);
    });
  });

  for (const scenario of unauthorizedRequests) {
    test(scenario.name, async ({ request, baseURL }) => {
      const response = await test.step('send request without valid auth', async () => {
        return request.fetch(`${baseURL}${scenario.path}`, {
          method: scenario.method,
          headers: scenario.headers,
          data: scenario.body,
        });
      });

      expect(response.status(), '401 unauthorized').toBe(401);
    });
  }
});
