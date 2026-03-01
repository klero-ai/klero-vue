import { defineComponent, onMounted, onUnmounted, watch, type PropType } from 'vue';
import { useKleroConfig } from '../useKleroConfig';
import { useKleroScript } from '../useKleroScript';
import type { WidgetPosition, WidgetTab } from '../types';

export const KleroWidget = defineComponent({
  name: 'KleroWidget',
  props: {
    position: { type: String as PropType<WidgetPosition>, default: 'bottom-right' },
    tabs: { type: Array as PropType<WidgetTab[]>, default: undefined },
    defaultTab: { type: String as PropType<WidgetTab>, default: undefined },
  },
  setup(props) {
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
          position: props.position,
          tabs: props.tabs,
          defaultTab: props.defaultTab,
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
