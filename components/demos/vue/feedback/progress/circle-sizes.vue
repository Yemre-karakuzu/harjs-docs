<script setup lang="ts">
import { GridSystem, Progress, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-16)">
    <Flex v-for="size in sizes" :key="size" flex-direction="column" align-items="center" gap="var(--space-8)">
      <Paragraph>{{ size }}</Paragraph>
      <Progress type="circle" :value="64" :size="size" is-visible-value />
    </Flex>
  </Flex>
</template>
