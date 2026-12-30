<script setup lang="ts">
import { GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-8)" width="100%">
    <Paragraph v-for="size in sizes" :key="size" :size="size">Body copy {{ size }}</Paragraph>
  </Flex>
</template>
