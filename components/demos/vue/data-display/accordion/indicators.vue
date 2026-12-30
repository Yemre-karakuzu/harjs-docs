<script setup lang="ts">
import { Accordion, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const ITEMS = [
  {
    key: "one",
    title: "What is included?",
    content: "Every plan includes the core components.",
  },
  {
    key: "two",
    title: "Can I change plans?",
    content: "You can switch plans at any time.",
  },
];
</script>

<template>
  <div style="width: 100%; max-width: 480px">
    <Flex flex-direction="column" align-items="stretch" gap="var(--space-24)" width="100%">
      <Accordion :items="ITEMS" :config="{ indicator: 'chevron' }" />
      <Accordion :items="ITEMS" :config="{ indicator: 'plus' }" />
      <Accordion :items="ITEMS" :config="{ indicator: 'plus-minus' }" />
      <Accordion :items="ITEMS" :config="{ indicator: 'chevron-close' }" />
    </Flex>
  </div>
</template>
