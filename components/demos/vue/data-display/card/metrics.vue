<script setup lang="ts">
import { Card, Chip, GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const metrics = [
  {
    label: "Revenue",
    value: "$48,240",
    hint: "vs last month",
    chip: { text: "+12.4%", color: "green" as const },
  },
  {
    label: "Active users",
    value: "3,812",
    hint: "across 14 workspaces",
    chip: { text: "+6.1%", color: "blue" as const },
  },
  {
    label: "Churn",
    value: "1.8%",
    hint: "30-day rolling",
    chip: { text: "−0.4%", color: "orange" as const },
  },
];
</script>

<template>
  <Flex flex-wrap="wrap" gap="var(--space-16)" width="100%">
    <div v-for="metric in metrics" :key="metric.label" style="flex: 1 1 12rem; min-width: 0">
      <Card>
        <Flex flex-direction="column" gap="var(--space-8)">
          <Flex align-items="center" justify-content="space-between" gap="var(--space-8)">
            <Paragraph size="sm" color="gray-500">{{ metric.label }}</Paragraph>
            <Chip :text="metric.chip.text" :color="metric.chip.color" variant="surface" size="sm" />
          </Flex>
          <span
            style="
              font-size: 1.75rem;
              font-weight: 700;
              letter-spacing: -0.04em;
              line-height: 1.15;
              color: light-dark(var(--gray-800), var(--gray-200));
            "
          >
            {{ metric.value }}
          </span>
          <Paragraph size="sm" color="gray-500">{{ metric.hint }}</Paragraph>
        </Flex>
      </Card>
    </div>
  </Flex>
</template>
