<script setup lang="ts">
import { ref } from "vue";
import { Steps, Typography } from "@harjs/vue-ui";

const { Paragraph } = Typography;

const STEPS = [
  { key: "start", title: "Start" },
  { key: "current", title: "Current" },
  { key: "later", title: "Later" },
];

const TEXTS: Record<string, string> = {
  start: "Tab to a completed step and press Enter or Space to go back.",
  current: "The current step has aria-current='step'.",
  later: "Without validation, future steps stay reachable from the track.",
};

const step = ref(1);
</script>

<template>
  <Steps v-model="step" name="docs-steps-keyboard" :steps="STEPS" :config="{ locale: 'en' }">
    <template #content="{ step: item }">
      <Paragraph>{{ TEXTS[item.key] }}</Paragraph>
    </template>
  </Steps>
</template>
