import { inject } from 'vue';
import { KLERO_CONFIG_KEY } from './plugin';
import type { KleroConfig } from './types';

export function useKleroConfig(): KleroConfig {
  const config = inject(KLERO_CONFIG_KEY);
  if (!config) {
    throw new Error('useKleroConfig must be used within KleroPlugin or <KleroProvider>');
  }
  return config;
}
