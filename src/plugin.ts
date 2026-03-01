import type { App, InjectionKey } from 'vue';
import type { KleroConfig } from './types';

export const KLERO_CONFIG_KEY: InjectionKey<KleroConfig> = Symbol('klero-config');

export interface KleroPluginOptions extends KleroConfig {}

export const KleroPlugin = {
  install(app: App, options: KleroPluginOptions) {
    const config: KleroConfig = {
      ...options,
      baseUrl: options.baseUrl ?? `https://${options.projectSlug}.klero.ai`,
    };
    app.provide(KLERO_CONFIG_KEY, config);
  },
};
