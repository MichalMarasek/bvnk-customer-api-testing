# BVNK Customer API Testing

Playwright API tests for the [BVNK simulator](https://bvnkapisimulator.pythonanywhere.com).

## Setup

```bash
npm install
cp .env.example .env   # optional
npm test
```

## Environments

Default target is the hosted simulator, but can be override with env vars:

`BVNK_ENV` - Named preset: `simulator` (default) or `local` 

`BVNK_API_BASE_URL` - Full base URL override — wins over `BVNK_ENV` 

```bash
npm run test:simulator
npm run test:local
cross-env BVNK_API_BASE_URL=https://my-api.example.com npm test
```

Presets are stored in `src/config/environments.ts`. Per-env dotenv files like `.env.local` are loaded when `BVNK_ENV` is set.