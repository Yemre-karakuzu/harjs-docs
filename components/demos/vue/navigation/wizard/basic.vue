<script setup lang="ts">
import { ref } from "vue";
import { Typography, Wizard } from "@harjs/vue-ui";

const { Paragraph } = Typography;

const STEPS = [
  { key: "account", title: "Account", icon: "Folder" as const },
  { key: "company", title: "Company", icon: "Document" as const },
  { key: "done", title: "Review", icon: "CheckCircle" as const },
];

const TEXTS: Record<string, string> = {
  account: "The sidebar is the flow name. This header is the current step.",
  company: "Completed steps in the sidebar are clickable. Future steps stay locked when validation is on.",
  done: "Complete clears session storage and resets an uncontrolled wizard.",
};

const step = ref(0);
</script>

<template>
  <Wizard
    v-model="step"
    name="docs-wizard-basic"
    title="Onboarding"
    description="Create the workspace, then invite the team."
    :steps="STEPS"
    :config="{ locale: 'en' }"
  >
    <template #content="{ step: item }">
      <Paragraph>{{ TEXTS[item.key] }}</Paragraph>
    </template>
  </Wizard>
</template>
