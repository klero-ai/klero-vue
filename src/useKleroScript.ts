import { ref, onMounted } from 'vue';

const loadedScripts = new Set<string>();
let loadPromise: Promise<void> | null = null;

export function useKleroScript(baseUrl: string) {
  const loaded = ref(false);
  const error = ref<string | null>(null);

  onMounted(() => {
    const src = `${baseUrl}/embed/klero.js`;

    if (loadedScripts.has(src)) {
      loaded.value = true;
      return;
    }

    if (loadPromise) {
      loadPromise
        .then(() => { loaded.value = true; })
        .catch((e) => { error.value = String(e); });
      return;
    }

    loadPromise = new Promise<void>((resolve, reject) => {
      const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
      if (existing) {
        loadedScripts.add(src);
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = () => {
        loadedScripts.add(src);
        resolve();
      };
      script.onerror = () => reject(new Error(`Failed to load Klero script: ${src}`));
      document.head.appendChild(script);
    });

    loadPromise
      .then(() => { loaded.value = true; })
      .catch((e) => { error.value = String(e); });
  });

  return { loaded, error };
}
