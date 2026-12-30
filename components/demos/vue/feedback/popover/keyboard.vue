<script setup lang="ts">
import { Button, GridSystem, Popover, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)">
    <Popover
      title="Keyboard"
      message="Escape closes the popover. Tab cycles the actions. Shift+Tab reverses."
      :config="{ buttons: { okay: 'Got it', cancel: 'Close' } }"
      @confirm="() => undefined"
    >
      <Button variant="outlined" color="primary">Open with keyboard</Button>
    </Popover>
    <Paragraph size="sm" color="gray-600">Focus the trigger, press Enter or Space, then Escape to dismiss.</Paragraph>
  </Flex>
</template>
