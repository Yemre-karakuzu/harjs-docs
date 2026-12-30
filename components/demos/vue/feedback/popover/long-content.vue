<script setup lang="ts">
import { Button, GridSystem, Popover, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const notes = [
  "Coverage is 94% and the bundle is in budget.",
  "Staging is two commits behind main.",
  "The changelog still needs the migration note.",
  "QA wants a pass on the empty states before we promote.",
  "Docs should mention the new Spinner in the feedback section.",
];
</script>

<template>
  <Popover title="Review notes">
    <template #content>
      <Flex flex-direction="column" gap="var(--space-8)">
        <Paragraph v-for="note in notes" :key="note" size="sm">{{ note }}</Paragraph>
      </Flex>
    </template>
    <Button variant="outlined" color="primary">Open notes</Button>
  </Popover>
</template>
