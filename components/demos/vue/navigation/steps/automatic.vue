<script setup lang="ts">
import { ref } from "vue";
import { Button, GridSystem, Steps, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const STEPS = [
  { key: "sync", title: "Sync" },
  { key: "map", title: "Map" },
  { key: "done", title: "Done" },
];

const TEXTS: Record<string, string> = {
  sync: "The parent owns this step. The track is not clickable.",
  map: "Advance with the buttons below the stepper.",
  done: "No Back/Next inside Steps when automatic.",
};

const step = ref(0);
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Steps v-model="step" name="docs-steps-automatic" :steps="STEPS" :config="{ locale: 'en', isAutomatic: true }">
      <template #content="{ step: item }">
        <Paragraph>{{ TEXTS[item.key] }}</Paragraph>
      </template>
    </Steps>
    <Flex gap="var(--space-8)">
      <Button variant="outlined" color="gray" :disabled="step === 0" @click="step--">Previous</Button>
      <Button color="primary" :disabled="step === STEPS.length - 1" @click="step++">Continue</Button>
    </Flex>
  </Flex>
</template>
