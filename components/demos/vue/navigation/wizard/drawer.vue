<script setup lang="ts">
import { ref } from "vue";
import { Button, Typography, Wizard } from "@harjs/vue-ui";

const { Paragraph } = Typography;

const STEPS = [
  { key: "people", title: "People", icon: "Folder" as const },
  { key: "role", title: "Role", icon: "Document" as const },
];

const TEXTS: Record<string, string> = {
  people: "Pass config.freeContent so Drawer padding does not wrap the chrome.",
  role: "Complete resets the uncontrolled index and clears session storage.",
};

const open = ref(false);
const step = ref(0);

const handleCompleted = () => {
  step.value = 0;
  open.value = false;
};
</script>

<template>
  <Button variant="outlined" color="primary" @click="open = true">Open wizard</Button>
  <Wizard.Drawer
    v-model="step"
    v-model:open="open"
    name="docs-wizard-drawer"
    title="Invite team"
    description="Sidebar stacks above the panel on small screens."
    size="4xl"
    :steps="STEPS"
    :config="{ locale: 'en', freeContent: true }"
    @completed="handleCompleted"
  >
    <template #content="{ step: item }">
      <Paragraph>{{ TEXTS[item.key] }}</Paragraph>
    </template>
  </Wizard.Drawer>
</template>
