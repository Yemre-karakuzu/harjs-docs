<script setup lang="ts">
import { GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const weights = ["400", "500", "600", "700", "800"] as const;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-8)" width="100%">
    <Paragraph v-for="weight in weights" :key="weight" :font-weight="weight">Weight {{ weight }}</Paragraph>
  </Flex>
</template>
