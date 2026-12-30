<script setup lang="ts">
import { Button, Chip, GridSystem, Paper, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;
</script>

<template>
  <Paper title="Workspace access">
    <template #action><Button color="primary" size="sm">Invite</Button></template>
    <Flex flex-direction="column" gap="var(--space-12)">
      <Paragraph>12 members can edit. 3 guests have read-only access to the design files.</Paragraph>
      <Flex flex-wrap="wrap" gap="var(--space-8)">
        <Chip text="Owners · 2" color="blue" variant="surface" size="sm" />
        <Chip text="Editors · 10" color="gray" variant="outlined" size="sm" />
        <Chip text="Guests · 3" color="gray" variant="borderless" size="sm" />
      </Flex>
    </Flex>
  </Paper>
</template>
