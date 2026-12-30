<script setup lang="ts">
import { ref } from "vue";
import { Steps, Typography } from "@harjs/vue-ui";

const { Paragraph } = Typography;

const STEPS = [
  { key: "plan", title: "Plan" },
  { key: "build", title: "Build" },
  { key: "ship", title: "Ship" },
];

const TEXTS: Record<string, string> = {
  plan: "Token names such as purple map to var(--purple-500).",
  build: "Raw CSS values also work: var(--cyan-500) or #7c3aed.",
  ship: "Current, completed, and pending each have their own color.",
};

const step = ref(1);
</script>

<template>
  <Steps
    v-model="step"
    name="docs-steps-theme-vertical"
    variant="vertical"
    :steps="STEPS"
    :config="{ locale: 'en', theme: { current: 'purple', completed: 'teal', pending: 'gray' } }"
  >
    <template #content="{ step: item }">
      <Paragraph>{{ TEXTS[item.key] }}</Paragraph>
    </template>
  </Steps>
</template>
