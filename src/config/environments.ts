export const ENVIRONMENT_NAMES = ['simulator', 'local'] as const;

export type EnvironmentName = (typeof ENVIRONMENT_NAMES)[number];

export type ResolvedEnvironmentName = EnvironmentName | 'custom';

export interface EnvironmentDefinition {
  label: string;
  baseURL: string;
}

export const DEFAULT_ENVIRONMENT: EnvironmentName = 'simulator';

export const ENVIRONMENTS: Record<EnvironmentName, EnvironmentDefinition> = {
  simulator: {
    label: 'simulator',
    baseURL: 'https://bvnkapisimulator.pythonanywhere.com',
  },
  local: {
    label: 'local',
    baseURL: 'http://localhost:8000',
  },
};

export interface EnvironmentConfig {
  name: ResolvedEnvironmentName;
  label: string;
  baseURL: string;
}
