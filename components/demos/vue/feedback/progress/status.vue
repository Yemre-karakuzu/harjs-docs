<script setup lang="ts">
import { GridSystem, Progress, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const bands = [
  { value: 12, label: "0–25" },
  { value: 38, label: "26–50" },
  { value: 63, label: "51–75" },
  { value: 88, label: "76–100" },
];
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Flex v-for="band in bands" :key="band.value" flex-direction="column" gap="var(--space-8)" width="100%">
      <Paragraph>{{ band.label }} · {{ band.value }}%</Paragraph>
      <Progress :value="band.value" :config="{ autoColor: true }" />
    </Flex>
  </Flex>
</template>
