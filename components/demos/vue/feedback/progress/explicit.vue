<script setup lang="ts">
import { GridSystem, Progress, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const colors = ["gray", "white", "red", "orange", "yellow", "green", "teal", "blue", "cyan", "purple", "pink"] as const;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Flex v-for="color in colors" :key="color" flex-direction="column" gap="var(--space-8)" width="100%">
      <Paragraph>{{ color }} · value 40</Paragraph>
      <Progress :value="40" :color="color" />
    </Flex>
  </Flex>
</template>
