import { config as loadDotenv } from 'dotenv';
import {
  DEFAULT_ENVIRONMENT,
  ENVIRONMENT_NAMES,
  ENVIRONMENTS,
  type EnvironmentConfig,
  type EnvironmentName,
  type ResolvedEnvironmentName,
} from './environments';

export function normalizeBaseUrl(url: string): string {
  return url.replace(/\/+$/, '');
}

export function isEnvironmentName(value: string): value is EnvironmentName {
  return ENVIRONMENT_NAMES.includes(value as EnvironmentName);
}

export function loadEnvironmentFiles(): void {
  loadDotenv();

  const envName = process.env.BVNK_ENV?.trim();
  if (envName) {
    loadDotenv({ path: `.env.${envName}`, override: true });
  }
}

export function resolveEnvironment(): EnvironmentConfig {
  const baseUrlOverride = process.env.BVNK_API_BASE_URL?.trim();

  if (baseUrlOverride) {
    const overrideName = process.env.BVNK_ENV?.trim();
    const name: ResolvedEnvironmentName =
      overrideName && isEnvironmentName(overrideName) ? overrideName : 'custom';

    return {
      name,
      label: name === 'custom' ? 'Custom API' : ENVIRONMENTS[name].label,
      baseURL: normalizeBaseUrl(baseUrlOverride),
    };
  }

  const envName = (process.env.BVNK_ENV?.trim() ?? DEFAULT_ENVIRONMENT) as EnvironmentName;

  if (!ENVIRONMENTS[envName]) {
    throw new Error(
      `Unknown BVNK_ENV "${envName}". Valid values: ${ENVIRONMENT_NAMES.join(', ')}`,
    );
  }

  return {
    name: envName,
    label: ENVIRONMENTS[envName].label,
    baseURL: normalizeBaseUrl(ENVIRONMENTS[envName].baseURL),
  };
}

export function listEnvironments(): EnvironmentConfig[] {
  return ENVIRONMENT_NAMES.map((name) => ({
    name,
    label: ENVIRONMENTS[name].label,
    baseURL: normalizeBaseUrl(ENVIRONMENTS[name].baseURL),
  }));
}
