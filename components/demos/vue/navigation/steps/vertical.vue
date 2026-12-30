<script setup lang="ts">
import { ref } from "vue";
import { Steps, Typography } from "@harjs/vue-ui";

const { Paragraph } = Typography;

const STEPS = [
  { key: "account", title: "Account" },
  { key: "company", title: "Company" },
  { key: "review", title: "Review" },
];

const TEXTS: Record<string, string> = {
  account: "The track sits on the left. Completed steps show a green check.",
  company: "The current step is a numbered badge. Pass theme to change the colors.",
  review: "Below 640px the track stacks above the panel.",
};

const step = ref(1);
</script>

<template>
  <Steps v-model="step" name="docs-steps-vertical" variant="vertical" :steps="STEPS" :config="{ locale: 'en' }">
    <template #content="{ step: item }">
      <Paragraph>{{ TEXTS[item.key] }}</Paragraph>
    </template>
  </Steps>
</template>
