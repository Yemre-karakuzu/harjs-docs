<script setup lang="ts">
import { GridSystem, Progress, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-24)" width="100%">
    <Flex flex-direction="column" gap="var(--space-8)" width="100%">
      <Paragraph>Hidden until hover</Paragraph>
      <Progress :value="72" />
    </Flex>
    <Flex flex-direction="column" gap="var(--space-8)" width="100%">
      <Paragraph>Pinned label</Paragraph>
      <Progress :value="72" is-visible-value />
    </Flex>
  </Flex>
</template>
