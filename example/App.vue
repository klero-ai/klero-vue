<script setup lang="ts">
import { ref } from 'vue';
import {
  KleroFeedback,
  KleroRoadmap,
  KleroChangelog,
  KleroWidget,
  KleroSurvey,
  useKleroEvents,
} from '../src';

// Config matching iOS, Android, and React Native examples
const SURVEY_ULID = '01KHRJEJDBP6T3PZZ7XFS5935Y';

type Tab = 'feedback' | 'roadmap' | 'changelog' | 'widget' | 'survey';

const tabs: { id: Tab; label: string }[] = [
  { id: 'feedback', label: 'Feedback' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'changelog', label: 'Changelog' },
  { id: 'widget', label: 'Widget' },
  { id: 'survey', label: 'Survey' },
];

const activeTab = ref<Tab>('feedback');
const events = ref<string[]>([]);
const showWidget = ref(false);
const showSurvey = ref(false);

const addEvent = (event: string) => {
  events.value.unshift(`${new Date().toLocaleTimeString()}: ${event}`);
};

const clearEvents = () => {
  events.value = [];
};

// Global event listener
useKleroEvents({
  'klero:survey:completed': (data) => addEvent(`Survey completed: ${data.responseUlid}`),
  'klero:survey:closed': (data) => addEvent(`Survey closed (completed: ${data.completed})`),
  'klero:survey:error': (data) => addEvent(`Survey error: ${data.error}`),
  'klero:widget:opened': () => addEvent('Widget opened'),
  'klero:widget:closed': () => addEvent('Widget closed'),
});

const handleSurveyComplete = (data: { surveyUlid: string; responseUlid: string }) => {
  console.log('Survey completed:', data);
};

const handleSurveyClose = (data: { surveyUlid: string; completed: boolean }) => {
  console.log('Survey closed:', data);
  showSurvey.value = false;
};

const handleSurveyError = (data: { surveyUlid: string; error: string }) => {
  console.error('Survey error:', data);
};
</script>

<template>
  <div class="container">
    <nav class="tab-bar">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        :class="['tab', { 'tab-active': activeTab === tab.id }]"
        @click="activeTab = tab.id"
      >
        {{ tab.label }}
      </button>
    </nav>

    <main class="content">
      <!-- Feedback -->
      <div v-if="activeTab === 'feedback'">
        <h2>Feedback Board</h2>
        <p class="description">Collect and manage user feedback with voting and comments.</p>
        <KleroFeedback style="min-height: 600px" />
      </div>

      <!-- Roadmap -->
      <div v-if="activeTab === 'roadmap'">
        <h2>Product Roadmap</h2>
        <p class="description">See what's planned, in progress, and completed.</p>
        <KleroRoadmap style="min-height: 600px" />
      </div>

      <!-- Changelog -->
      <div v-if="activeTab === 'changelog'">
        <h2>Changelog</h2>
        <p class="description">Stay up to date with the latest product updates.</p>
        <KleroChangelog style="min-height: 600px" />
      </div>

      <!-- Widget -->
      <div v-if="activeTab === 'widget'">
        <h2>In-App Widget</h2>
        <p class="description">
          All-in-one floating widget with feedback, changelog, and roadmap tabs.
        </p>
        <button
          :class="['btn', showWidget ? 'btn-danger' : 'btn-primary']"
          @click="showWidget = !showWidget"
        >
          {{ showWidget ? 'Remove Widget' : 'Show Widget' }}
        </button>
        <KleroWidget
          v-if="showWidget"
          position="bottom-right"
          :tabs="['feedback', 'roadmap', 'changelog']"
        />
      </div>

      <!-- Survey -->
      <div v-if="activeTab === 'survey'">
        <h2>Surveys</h2>
        <p class="description">
          Collect structured responses from users with customizable surveys.
        </p>
        <button class="btn btn-primary" @click="showSurvey = !showSurvey">
          {{ showSurvey ? 'Close Survey' : 'Open Survey' }}
        </button>
        <KleroSurvey
          v-if="showSurvey"
          :survey-ulid="SURVEY_ULID"
          @complete="handleSurveyComplete"
          @close="handleSurveyClose"
          @error="handleSurveyError"
        />
      </div>
    </main>

    <!-- Event Log -->
    <div v-if="events.length > 0" class="event-log">
      <div class="event-header">
        <strong>Event Log</strong>
        <button class="clear-btn" @click="clearEvents">Clear</button>
      </div>
      <div v-for="(event, i) in events" :key="i" class="event-text">
        {{ event }}
      </div>
    </div>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.container {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  max-width: 960px;
  margin: 0 auto;
  padding: 16px;
}

.tab-bar {
  display: flex;
  gap: 4px;
  border-bottom: 2px solid #e5e7eb;
  margin-bottom: 24px;
}

.tab {
  padding: 10px 20px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: #6b7280;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
}

.tab-active {
  color: #3b82f6;
  border-bottom-color: #3b82f6;
}

.content {
  min-height: 400px;
}

.description {
  color: #6b7280;
  margin-bottom: 16px;
}

.button-group {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
}

.btn-primary {
  background-color: #3b82f6;
  color: #fff;
}

.btn-danger {
  background-color: #ef4444;
  color: #fff;
}

.btn-outline {
  background-color: #fff;
  color: #3b82f6;
  border: 1px solid #3b82f6;
}

.event-log {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #1f2937;
  color: #d1d5db;
  padding: 12px;
  max-height: 160px;
  overflow: auto;
  font-family: monospace;
  font-size: 12px;
}

.event-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  color: #fff;
}

.clear-btn {
  background: none;
  border: none;
  color: #ef4444;
  cursor: pointer;
  font-size: 12px;
}

.event-text {
  padding: 2px 0;
}
</style>
