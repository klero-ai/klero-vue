import { useKleroConfig } from '../useKleroConfig';
import { useKleroScript } from '../useKleroScript';

export function useKleroSurvey() {
  const config = useKleroConfig();
  const { loaded } = useKleroScript(config.baseUrl!);

  function open(surveyUlid: string) {
    if (!loaded.value) {
      console.warn('Klero script not loaded yet');
      return;
    }
    window.Klero?.openSurvey(surveyUlid);
  }

  function close() {
    window.KleroSurvey?.close();
  }

  return { open, close };
}
