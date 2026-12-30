<script setup lang="ts">
import { Button, Card, Chip, GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;
</script>

<template>
  <Card title="Aurora Release">
    <template #actions><Button variant="borderless" color="primary" size="sm">Open</Button></template>
    <Flex flex-direction="column" gap="var(--space-12)">
      <Paragraph>
        Sprint 24 is on track. Design is signed off, API review is in progress, and docs are catching up.
      </Paragraph>
      <Flex flex-wrap="wrap" align-items="center" gap="var(--space-8)">
        <Chip text="In review" color="blue" variant="surface" size="sm" />
        <Chip text="8 tasks" color="gray" variant="outlined" size="sm" />
        <Chip text="Updated 2h ago" color="gray" variant="borderless" size="sm" />
      </Flex>
    </Flex>
  </Card>
</template>
