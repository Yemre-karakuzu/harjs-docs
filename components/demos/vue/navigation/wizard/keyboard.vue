<script setup lang="ts">
import { ref } from "vue";
import { Typography, Wizard } from "@harjs/vue-ui";

const { Paragraph } = Typography;

const STEPS = [
  { key: "start", title: "Start" },
  { key: "current", title: "Current" },
  { key: "later", title: "Later" },
];

const TEXTS: Record<string, string> = {
  start: "Completed steps are buttons. Enter or Space goes back.",
  current: "The current item has aria-current='step'.",
  later: "Without validation, future steps stay reachable from the sidebar.",
};

const step = ref(1);
</script>

<template>
  <Wizard
    v-model="step"
    name="docs-wizard-keyboard"
    title="Keyboard"
    description="Tab the sidebar, then Enter or Space."
    :steps="STEPS"
    :config="{ locale: 'en' }"
  >
    <template #content="{ step: item }">
      <Paragraph>{{ TEXTS[item.key] }}</Paragraph>
    </template>
  </Wizard>
</template>
