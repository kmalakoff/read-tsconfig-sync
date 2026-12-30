import type * as TSConfigSchema from './lib/ts-config-schema.ts';

export * as TSConfigSchema from './lib/ts-config-schema.ts';
export interface TSConfig {
  path: string;
  config: TSConfigSchema.TSConfigData;
}
