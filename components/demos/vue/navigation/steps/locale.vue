<script setup lang="ts">
import { ref } from "vue";
import { Steps, Typography } from "@harjs/vue-ui";

const { Paragraph } = Typography;

const STEPS = [
  { key: "one", title: "Details" },
  { key: "two", title: "Confirm" },
];

const TEXTS: Record<string, string> = {
  one: "Custom labels override the locale strings.",
  two: "Locale still drives the screen-reader status text.",
};

const step = ref(0);
</script>

<template>
  <Steps
    v-model="step"
    name="docs-steps-locale"
    :labels="{ back: 'Previous', next: 'Continue', step: 'Stage' }"
    :steps="STEPS"
    :config="{ locale: 'en' }"
  >
    <template #content="{ step: item }">
      <Paragraph>{{ TEXTS[item.key] }}</Paragraph>
    </template>
  </Steps>
</template>
