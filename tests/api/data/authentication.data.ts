export const unauthorizedRequests = [
  {
    name: 'invalid token on /echo → 401',
    method: 'POST' as const,
    path: '/echo',
    headers: {
      Authorization: 'Bearer invalid-token',
      'Content-Type': 'application/json',
    },
    body: { test: true },
  },
  {
    name: 'no token on /api/wallet → 401',
    method: 'GET' as const,
    path: '/api/wallet',
  },
];
