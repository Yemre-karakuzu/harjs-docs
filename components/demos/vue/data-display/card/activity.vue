<script setup lang="ts">
import { Card, Chip, Divider, GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const events = [
  { title: "Deployed aurora-web", meta: "Ada · 12 min ago", chip: { text: "Ship", color: "green" as const } },
  { title: "Opened pull request #418", meta: "Grace · 1h ago", chip: { text: "Review", color: "blue" as const } },
  { title: "Updated billing method", meta: "Alan · Yesterday", chip: { text: "Billing", color: "orange" as const } },
];
</script>

<template>
  <Card title="Activity">
    <template #actions><Chip text="Live" color="green" variant="surface" size="sm" /></template>
    <Flex flex-direction="column">
      <div v-for="(event, index) in events" :key="event.title">
        <Divider v-if="index > 0" :config="{ margin: '0.75rem 0' }" />
        <Flex align-items="center" justify-content="space-between" gap="var(--space-12)">
          <Flex flex-direction="column" gap="var(--space-2)" :flex-grow="1">
            <span style="font-weight: 600; color: light-dark(var(--gray-800), var(--gray-200)); line-height: 1.35">
              {{ event.title }}
            </span>
            <Paragraph size="sm" color="gray-500">{{ event.meta }}</Paragraph>
          </Flex>
          <Chip :text="event.chip.text" :color="event.chip.color" variant="outlined" size="sm" />
        </Flex>
      </div>
    </Flex>
  </Card>
</template>
