import { defineComponent, onMounted, onUnmounted, watch, type PropType } from 'vue';
import { useKleroConfig } from '../useKleroConfig';
import { useKleroScript } from '../useKleroScript';
import { useKleroEvents } from '../useKleroEvents';
import type { KleroSurveyCompletedEvent, KleroSurveyClosedEvent, KleroSurveyErrorEvent } from '../types';

export const KleroSurvey = defineComponent({
  name: 'KleroSurvey',
  props: {
    surveyUlid: { type: String as PropType<string>, required: true },
  },
  emits: {
    complete: (_data: KleroSurveyCompletedEvent) => true,
    close: (_data: KleroSurveyClosedEvent) => true,
    error: (_data: KleroSurveyErrorEvent) => true,
  },
  setup(props, { emit }) {
    const config = useKleroConfig();
    const { loaded } = useKleroScript(config.baseUrl!);
    let surveyEl: HTMLElement | null = null;

    useKleroEvents({
      'klero:survey:completed': (data) => emit('complete', data),
      'klero:survey:closed': (data) => emit('close', data),
      'klero:survey:error': (data) => emit('error', data),
    });

    function mount() {
      if (!loaded.value || surveyEl) return;

      surveyEl = document.createElement('klero-survey');
      surveyEl.setAttribute(
        'data-config',
        JSON.stringify({
          projectId: config.projectSlug,
          baseUrl: config.baseUrl,
          customerToken: config.customerToken,
          loginUrl: config.loginUrl,
          surveyUlid: props.surveyUlid,
        }),
      );
      document.body.appendChild(surveyEl);
    }

    function cleanup() {
      window.KleroSurvey?.destroy();
      surveyEl?.remove();
      surveyEl = null;
    }

    watch(loaded, mount);
    onMounted(mount);
    onUnmounted(cleanup);

    // Renders nothing — survey appends to body as modal
    return () => null;
  },
});
