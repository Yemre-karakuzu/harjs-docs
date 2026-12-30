<script setup lang="ts">
import { ref } from "vue";
import { Steps, Typography } from "@harjs/vue-ui";

const { Paragraph } = Typography;

const STEPS = [
  { key: "account", title: "Account", description: "Your profile details" },
  { key: "company", title: "Company", description: "Name your workspace" },
  { key: "review", title: "Review", description: "Confirm your settings" },
];

const TEXTS: Record<string, string> = {
  account: "Create the workspace owner account.",
  company: "Add the company name and billing profile.",
  review: "Confirm the details, then continue in your app.",
};

const step = ref(1);
</script>

<template>
  <Steps v-model="step" name="docs-steps-basic" :steps="STEPS" :config="{ locale: 'en' }">
    <template #content="{ step: item }">
      <Paragraph>{{ TEXTS[item.key] }}</Paragraph>
    </template>
  </Steps>
</template>
