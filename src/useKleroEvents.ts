import { onMounted, onUnmounted } from 'vue';
import type { KleroEventMap, KleroEventType } from './types';

type KleroEventCallbacks = {
  [K in KleroEventType]?: (data: KleroEventMap[K]) => void;
};

export function useKleroEvents(callbacks: KleroEventCallbacks): void {
  const handler = (event: MessageEvent) => {
    if (!event.data || typeof event.data !== 'object' || !event.data.type) {
      return;
    }

    const { type, data } = event.data as { type: string; data?: unknown };
    const cb = callbacks[type as KleroEventType];

    if (cb) {
      (cb as (data: unknown) => void)(data);
    }
  };

  onMounted(() => {
    window.addEventListener('message', handler);
  });

  onUnmounted(() => {
    window.removeEventListener('message', handler);
  });
}
