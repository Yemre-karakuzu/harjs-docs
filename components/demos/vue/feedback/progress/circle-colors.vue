<script setup lang="ts">
import { GridSystem, Progress, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const colors = ["gray", "white", "red", "orange", "yellow", "green", "teal", "blue", "cyan", "purple", "pink"] as const;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-16)">
    <Flex v-for="color in colors" :key="color" flex-direction="column" align-items="center" gap="var(--space-8)">
      <Paragraph>{{ color }}</Paragraph>
      <Progress type="circle" :value="64" :color="color" is-visible-value />
    </Flex>
  </Flex>
</template>
