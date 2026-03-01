# @klero/vue

Official Vue 3 SDK for [Klero](https://klero.ai) — embed feedback boards, roadmaps, changelogs, surveys, and widgets in your Vue app.

## Installation

```bash
npm install @klero/vue
```

## Quick Start

### Plugin approach

```ts
import { createApp } from 'vue';
import { KleroPlugin } from '@klero/vue';

const app = createApp(App);
app.use(KleroPlugin, { projectSlug: 'your-project' });
app.mount('#app');
```

### Provider approach

```vue
<script setup>
import { KleroProvider, KleroFeedback, KleroWidget } from '@klero/vue';
</script>

<template>
  <KleroProvider project-slug="your-project">
    <KleroFeedback />
    <KleroWidget position="bottom-right" :tabs="['feedback', 'changelog']" />
  </KleroProvider>
</template>
```

## Components

### `<KleroProvider>`

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `project-slug` | `string` | Yes | Your Klero project slug |
| `base-url` | `string` | No | Custom base URL |
| `customer-token` | `string` | No | JWT for authenticated users |
| `login-url` | `string` | No | Login redirect URL |

### `<KleroFeedback />`, `<KleroChangelog />`

Inline embeds. No additional props required.

### `<KleroRoadmap />`

| Prop | Type | Description |
|------|------|-------------|
| `roadmap-slug` | `string` | Specific roadmap to display |

### `<KleroWidget />`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `position` | `'bottom-right' \| 'bottom-left'` | `'bottom-right'` | Widget position |
| `tabs` | `string[]` | All | Visible tabs |
| `default-tab` | `string` | First | Initial tab |

### `<KleroSurvey />`

| Prop | Type | Required |
|------|------|----------|
| `survey-ulid` | `string` | Yes |

| Event | Payload |
|-------|---------|
| `@complete` | `{ surveyUlid, responseUlid, answers }` |
| `@close` | `{ surveyUlid, completed }` |
| `@error` | `{ surveyUlid, error }` |

## Composables

### `useKleroSurvey()`

```ts
const { open, close } = useKleroSurvey();
open('survey-ulid');
```

### `useKleroWidget()`

```ts
const { open, close } = useKleroWidget();
open();
```

## SSR Support

All components are SSR-safe (Nuxt compatible). DOM access only in `onMounted`.

## License

MIT
