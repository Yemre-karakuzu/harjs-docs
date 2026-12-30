<script setup lang="ts">
import { GridSystem, Progress, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const values = [12, 38, 63, 88];
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-24)" width="100%">
    <Flex flex-direction="column" gap="var(--space-16)" width="100%">
      <Paragraph>Default inference</Paragraph>
      <Progress
        v-for="value in values"
        :key="`default-${value}`"
        :value="value"
        is-visible-value
        :config="{ autoColor: true }"
      />
    </Flex>
    <Flex flex-direction="column" gap="var(--space-16)" width="100%">
      <Paragraph>Reversed inference</Paragraph>
      <Progress
        v-for="value in values"
        :key="`reverse-${value}`"
        :value="value"
        reverse
        is-visible-value
        :config="{ autoColor: true }"
      />
    </Flex>
  </Flex>
</template>
