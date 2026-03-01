import { createApp } from 'vue';
import { KleroPlugin } from '../src';
import App from './App.vue';

const app = createApp(App);

app.use(KleroPlugin, {
  projectSlug: 'feedback',
  baseUrl: 'https://feedback.klero.ai',
});

app.mount('#app');
