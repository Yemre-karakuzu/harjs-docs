<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";
import { Button, GridSystem, Progress, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const TASKS = [
  { label: "Design tokens", value: 100 },
  { label: "Component API", value: 76 },
  { label: "Documentation", value: 42 },
];

const percent = ref(0);
const running = ref(false);
let timer: ReturnType<typeof setInterval> | undefined;

const stop = () => {
  clearInterval(timer);
  running.value = false;
};

const start = () => {
  percent.value = 0;
  running.value = true;
  timer = setInterval(() => {
    percent.value = Math.min(100, percent.value + 2);
    if (percent.value === 100) stop();
  }, 40);
};

onBeforeUnmount(stop);
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-20)" width="100%">
    <Flex flex-direction="column" gap="var(--space-12)" width="100%">
      <Paragraph>Sprint 24</Paragraph>
      <Flex v-for="task in TASKS" :key="task.label" flex-direction="column" gap="var(--space-8)" width="100%">
        <Paragraph>{{ task.label }} · {{ task.value }}%</Paragraph>
        <Progress :value="task.value" />
      </Flex>
    </Flex>
    <Flex flex-direction="column" gap="var(--space-12)" width="100%">
      <Paragraph>{{ percent >= 100 ? "tokens.json uploaded" : "Upload tokens.json" }}</Paragraph>
      <Progress :value="percent" is-visible-value />
      <Flex gap="var(--space-8)">
        <Button color="primary" :disabled="running" @click="start">
          {{ percent >= 100 ? "Upload again" : "Start upload" }}
        </Button>
      </Flex>
    </Flex>
  </Flex>
</template>
