<script setup lang="ts">
import { ref } from "vue";
import { Typography, Wizard } from "@harjs/vue-ui";

const { Paragraph } = Typography;

const STEPS = [
  { key: "one", title: "Details" },
  { key: "two", title: "Confirm" },
];

const TEXTS: Record<string, string> = {
  one: "Buttons and status text come from the English locale.",
  two: "Default locale is Turkish when config.locale is omitted.",
};

const step = ref(0);
</script>

<template>
  <Wizard v-model="step" name="docs-wizard-locale" title="Workspace" :steps="STEPS" :config="{ locale: 'en' }">
    <template #content="{ step: item }">
      <Paragraph>{{ TEXTS[item.key] }}</Paragraph>
    </template>
  </Wizard>
</template>
