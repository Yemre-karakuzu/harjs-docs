<script setup lang="ts">
import { Avatar, Button, Card, Chip, GridSystem, Icon, Timeline, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;
</script>

<template>
  <Timeline size="lg" variant="surface" color="gray">
    <Timeline.Item description="1 January 2026">
      <template #indicator><Icon icon="Columns" /></template>
      <template #title>
        <Flex flex-wrap="wrap" align-items="center" gap="var(--space-8)">
          Lucas Moras changed the labels
          <Chip text="Design" color="purple" variant="surface" size="sm" />
          <Chip text="API" color="blue" variant="surface" size="sm" />
        </Flex>
      </template>
    </Timeline.Item>
    <Timeline.Item color="red" title="Jenna Smith removed Enas" description="12 January 2026">
      <template #indicator><Icon icon="UserMinus" /></template>
    </Timeline.Item>
    <Timeline.Item title="Erica Stone commented" description="12 January 2026">
      <template #indicator><Avatar name="Erica Stone" color="primary" aria-hidden="true" /></template>
      <Card>
        <Flex flex-direction="column" align-items="flex-start" gap="var(--space-12)">
          <Paragraph>The new flow is much easier to follow. Can we ship it with the next release?</Paragraph>
          <Button size="sm" variant="outlined" color="gray">Reply</Button>
        </Flex>
      </Card>
    </Timeline.Item>
  </Timeline>
</template>
