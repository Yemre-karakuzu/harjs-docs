<script setup lang="ts">
import { Button, GridSystem, Popover, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;
</script>

<template>
  <Popover title="Owners">
    <template #content>
      <Flex flex-direction="column" gap="var(--space-8)">
        <Paragraph size="sm">Design — Lina Park</Paragraph>
        <Paragraph size="sm">API — Mateo Ruiz</Paragraph>
        <Paragraph size="sm">Docs — Sam Okonkwo</Paragraph>
      </Flex>
    </template>
    <Button variant="outlined" color="primary">View owners</Button>
  </Popover>
</template>
