<script setup lang="ts">
import { GridSystem, Spinner, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;
</script>

<template>
  <Flex align-items="center" gap="var(--space-8)">
    <Spinner size="sm" label="Checking the pipeline." />
    <Paragraph>Checking the pipeline.</Paragraph>
  </Flex>
</template>
