<script setup lang="ts">
import { Card, GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const variants = [
  {
    variant: "outlined",
    title: "Outlined",
    body: "Default surface. Canvas background and a subtle border, no shadow.",
  },
  {
    variant: "surface",
    title: "Surface",
    body: "Tinted fill with a matching border. Use for a quieter accent.",
  },
  {
    variant: "surface-borderless",
    title: "Surface borderless",
    body: "Same tint, no border. Sits flush on grouped layouts.",
  },
  {
    variant: "filled",
    title: "Filled",
    body: "Solid color for a primary highlight or hero tile.",
  },
] as const;
</script>

<template>
  <Flex flex-wrap="wrap" gap="var(--space-16)" width="100%">
    <div v-for="item in variants" :key="item.variant" style="flex: 1 1 16rem; min-width: 0">
      <Card :title="item.title" :variant="item.variant" color="blue">
        <Flex flex-direction="column" gap="var(--space-12)">
          <Paragraph :color="item.variant === 'filled' ? 'var(--color-text-on-dark)' : undefined">
            {{ item.body }}
          </Paragraph>
        </Flex>
      </Card>
    </div>
  </Flex>
</template>
