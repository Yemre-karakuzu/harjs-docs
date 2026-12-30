<script setup lang="ts">
import { GridSystem, Progress, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Flex v-for="size in sizes" :key="size" flex-direction="column" gap="var(--space-8)" width="100%">
      <Paragraph>{{ size }}</Paragraph>
      <Progress :value="64" :size="size" />
    </Flex>
  </Flex>
</template>
