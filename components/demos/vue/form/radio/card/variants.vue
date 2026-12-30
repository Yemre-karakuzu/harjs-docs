<script setup lang="ts">
import { GridSystem, Radio } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const cards = [
  { label: "Neutral outlined (default)", variant: "outlined", color: "white" },
  { label: "Blue outlined", variant: "outlined", color: "blue" },
  { label: "Blue subtle", variant: "surface-borderless", color: "blue" },
  { label: "Blue filled", variant: "filled", color: "blue" },
] as const;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)" width="min(100%, 420px)">
    <Radio.Card
      v-for="(card, index) in cards"
      :key="card.label"
      :title="card.label"
      description="The whole card toggles this option."
      :variant="card.variant"
      :color="card.color"
      :default-value="index === 0"
      :name="`card-variants-${index}`"
    />
  </Flex>
</template>
