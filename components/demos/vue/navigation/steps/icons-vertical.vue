<script setup lang="ts">
import { ref } from "vue";
import { Steps, Typography } from "@harjs/vue-ui";

const { Paragraph } = Typography;

const STEPS = [
  { key: "account", title: "Account", icon: "Folder" as const },
  { key: "company", title: "Company", icon: "Document" as const },
  { key: "payment", title: "Payment", icon: "CreditCard" as const },
];

const TEXTS: Record<string, string> = {
  account: "Pending and current badges show the step icon.",
  company: "Completed badges keep the check.",
  payment: "The same icon name works in horizontal and vertical tracks.",
};

const step = ref(1);
</script>

<template>
  <Steps v-model="step" name="docs-steps-icons-vertical" variant="vertical" :steps="STEPS" :config="{ locale: 'en' }">
    <template #content="{ step: item }">
      <Paragraph>{{ TEXTS[item.key] }}</Paragraph>
    </template>
  </Steps>
</template>
