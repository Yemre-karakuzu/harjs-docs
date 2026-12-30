<script setup lang="ts">
import { GridSystem, Progress, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const values = [0, 25, 50, 75, 100];
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Flex v-for="value in values" :key="value" flex-direction="column" gap="var(--space-8)" width="100%">
      <Paragraph>{{ value }}%</Paragraph>
      <Progress :value="value" />
    </Flex>
  </Flex>
</template>
