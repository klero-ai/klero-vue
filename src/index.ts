// Plugin
export { KleroPlugin, KLERO_CONFIG_KEY } from './plugin';
export type { KleroPluginOptions } from './plugin';

// Provider
export { KleroProvider } from './components/KleroProvider';

// Components
export { KleroFeedback } from './components/KleroFeedback';
export { KleroRoadmap } from './components/KleroRoadmap';
export { KleroChangelog } from './components/KleroChangelog';
export { KleroWidget } from './components/KleroWidget';
export { KleroSurvey } from './components/KleroSurvey';

// Composables
export { useKleroSurvey } from './composables/useKleroSurvey';
export { useKleroWidget } from './composables/useKleroWidget';
export { useKleroEvents } from './useKleroEvents';
export { useKleroScript } from './useKleroScript';
export { useKleroConfig } from './useKleroConfig';

// Types
export type {
  KleroConfig,
  WidgetPosition,
  WidgetTab,
  KleroWidgetConfig,
  KleroSurveyCompletedEvent,
  KleroSurveyClosedEvent,
  KleroSurveyErrorEvent,
  KleroEventMap,
  KleroEventType,
} from './types';
