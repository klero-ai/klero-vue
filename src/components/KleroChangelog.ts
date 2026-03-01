import { defineComponent, ref, h, onMounted, onUnmounted, watch } from 'vue';
import { useKleroConfig } from '../useKleroConfig';
import { useKleroScript } from '../useKleroScript';

export const KleroChangelog = defineComponent({
  name: 'KleroChangelog',
  setup(_, { attrs }) {
    const config = useKleroConfig();
    const containerRef = ref<HTMLDivElement>();
    const { loaded } = useKleroScript(config.baseUrl!);

    let mounted = false;

    function mount() {
      if (!loaded.value || !containerRef.value || mounted) return;
      mounted = true;

      const el = document.createElement('klero-changelog');
      el.setAttribute(
        'data-config',
        JSON.stringify({
          projectId: config.projectSlug,
          baseUrl: config.baseUrl,
          customerToken: config.customerToken,
          loginUrl: config.loginUrl,
        }),
      );
      containerRef.value.appendChild(el);
    }

    watch(loaded, mount);
    onMounted(mount);
    onUnmounted(() => {
      if (containerRef.value) {
        containerRef.value.innerHTML = '';
      }
    });

    return () => h('div', { ref: containerRef, ...attrs });
  },
});
