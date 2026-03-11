import { defineComponent, onMounted, onUnmounted, watch } from 'vue';
import { useKleroConfig } from '../useKleroConfig';
import { useKleroScript } from '../useKleroScript';

export const KleroWidget = defineComponent({
  name: 'KleroWidget',
  props: {},
  setup() {
    const config = useKleroConfig();
    const { loaded } = useKleroScript(config.baseUrl!);
    let widgetEl: HTMLElement | null = null;

    function mount() {
      if (!loaded.value || widgetEl) return;

      widgetEl = document.createElement('klero-widget');
      widgetEl.setAttribute(
        'data-config',
        JSON.stringify({
          projectId: config.projectSlug,
          baseUrl: config.baseUrl,
          customerToken: config.customerToken,
          loginUrl: config.loginUrl,
        }),
      );
      document.body.appendChild(widgetEl);
    }

    function cleanup() {
      window.KleroWidget?.destroy();
      widgetEl?.remove();
      widgetEl = null;
    }

    watch(loaded, mount);
    onMounted(mount);
    onUnmounted(cleanup);

    // Renders nothing — widget appends to body
    return () => null;
  },
});
