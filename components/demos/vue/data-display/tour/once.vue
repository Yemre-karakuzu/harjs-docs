<script setup lang="ts">
import { onMounted, ref } from "vue";
import { Button, Chip, GridSystem, Paper, Tour, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const STORAGE_KEY = "har-tour::docs-vue-tour-once";

const STEPS = [
  {
    target: "#tour-vue-once-menu",
    title: "Sidebar",
    description: "This run is stored in localStorage. Reload will not reopen it until you reset.",
  },
  {
    target: "#tour-vue-once-save",
    title: "Save",
    description: "Skip or Finish writes the seen flag. Use Reset seen to play it again.",
  },
];

const open = ref(false);
const step = ref(0);
const seen = ref(false);

const handleStart = () => {
  step.value = 0;
  open.value = true;
};

const handleReset = () => {
  localStorage.removeItem(STORAGE_KEY);
  seen.value = false;
};

onMounted(() => {
  seen.value = localStorage.getItem(STORAGE_KEY) === "1";
});
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Flex flex-wrap="wrap" align-items="center" gap="var(--space-8)">
      <Button color="primary" @click="handleStart">Start once</Button>
      <Button variant="outlined" color="gray" @click="handleReset">Reset seen</Button>
      <Chip :text="seen ? 'Seen' : 'Not seen'" :color="seen ? 'green' : 'gray'" size="sm" />
    </Flex>
    <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
      <span id="tour-vue-once-menu"><Chip text="Menu" color="orange" variant="surface" size="sm" /></span>
      <span id="tour-vue-once-save"><Button color="primary" size="sm">Save</Button></span>
    </Flex>
    <Paper>
      <Paragraph>
        Pass
        <code>name</code>
        so Skip and Finish persist.
        <code>config.once</code>
        defaults to true for uncontrolled auto-start.
      </Paragraph>
    </Paper>
    <Tour
      v-model="step"
      v-model:open="open"
      name="docs-vue-tour-once"
      :steps="STEPS"
      :config="{ locale: 'en', once: true }"
      @skip="seen = true"
      @finish="seen = true"
    />
  </Flex>
</template>
