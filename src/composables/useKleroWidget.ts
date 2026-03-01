import { useKleroConfig } from '../useKleroConfig';
import { useKleroScript } from '../useKleroScript';

export function useKleroWidget() {
  const config = useKleroConfig();
  const { loaded } = useKleroScript(config.baseUrl!);

  function open() {
    if (!loaded.value) {
      console.warn('Klero script not loaded yet');
      return;
    }
    window.dispatchEvent(new CustomEvent('klero-widget-open'));
  }

  function close() {
    window.dispatchEvent(new CustomEvent('klero-widget-close'));
  }

  return { open, close };
}
