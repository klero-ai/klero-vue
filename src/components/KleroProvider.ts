import { defineComponent, provide, computed, h, type PropType } from 'vue';
import { KLERO_CONFIG_KEY } from '../plugin';
import { useKleroScript } from '../useKleroScript';
import type { KleroConfig } from '../types';

export const KleroProvider = defineComponent({
  name: 'KleroProvider',
  props: {
    projectSlug: { type: String, required: true },
    baseUrl: { type: String as PropType<string | undefined>, default: undefined },
    customerToken: { type: String as PropType<string | undefined>, default: undefined },
    loginUrl: { type: String as PropType<string | undefined>, default: undefined },
  },
  setup(props, { slots, expose }) {
    const resolvedBaseUrl = computed(() => props.baseUrl ?? `https://${props.projectSlug}.klero.ai`);
    const { loaded, error } = useKleroScript(resolvedBaseUrl.value);

    const config = computed<KleroConfig>(() => ({
      projectSlug: props.projectSlug,
      baseUrl: resolvedBaseUrl.value,
      customerToken: props.customerToken,
      loginUrl: props.loginUrl,
    }));

    provide(KLERO_CONFIG_KEY, config.value);
    expose({ loaded, error });

    return () => slots.default?.();
  },
});
