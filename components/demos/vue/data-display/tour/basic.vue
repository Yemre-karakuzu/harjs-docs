<script setup lang="ts">
import { ref } from "vue";
import { Button, Chip, GridSystem, Paper, Tour, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const STEPS = [
  {
    target: "#tour-vue-search",
    title: "Search",
    description: "Filter the workspace from here. Shortcuts stay on the trailing chip.",
    placement: "bottom" as const,
  },
  {
    target: "#tour-vue-create",
    title: "Create",
    description: "Start a new record. The tour Next control moves you to the next highlight.",
    placement: "bottom" as const,
  },
  {
    target: "#tour-vue-status",
    title: "Status",
    description: "Live health for the current environment. Finish closes the tour.",
    placement: "left" as const,
  },
];

const open = ref(false);
const step = ref(0);

const handleStart = () => {
  step.value = 0;
  open.value = true;
};
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Button color="primary" style="align-self: flex-start" @click="handleStart">Start tour</Button>
    <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
      <span id="tour-vue-search"><Chip text="Search ⌘K" color="gray" variant="surface" size="sm" /></span>
      <span id="tour-vue-create"><Button color="primary" size="sm">Create</Button></span>
      <span id="tour-vue-status"><Chip text="Healthy" color="green" variant="filled" size="sm" /></span>
    </Flex>
    <Paper title="Workspace">
      <Paragraph>
        Highlighted controls sit in the toolbar. Previous is hidden on the first step; Finish replaces Next on the last
        step.
      </Paragraph>
    </Paper>
    <Tour v-model="step" v-model:open="open" :steps="STEPS" :config="{ locale: 'en' }" />
  </Flex>
</template>
