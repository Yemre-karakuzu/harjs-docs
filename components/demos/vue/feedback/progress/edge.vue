<script setup lang="ts">
import { GridSystem, Progress, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Flex flex-direction="column" gap="var(--space-8)" width="100%">
      <Paragraph>0%</Paragraph>
      <Progress :value="0" is-visible-value />
    </Flex>
    <Flex flex-direction="column" gap="var(--space-8)" width="100%">
      <Paragraph>100%</Paragraph>
      <Progress :value="100" is-visible-value />
    </Flex>
  </Flex>
</template>
