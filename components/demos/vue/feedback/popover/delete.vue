<script setup lang="ts">
import { ref } from "vue";
import { Button, GridSystem, Popover, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const status = ref("Sprint 24 is in review.");

const handleConfirm = (confirm: boolean) => {
  if (confirm) status.value = "Sprint 24 was deleted.";
};
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)">
    <Popover
      title="Delete sprint?"
      message="Sprint 24 will be removed from the board. This cannot be undone."
      :config="{ buttons: { okay: 'Delete', cancel: 'Cancel' } }"
      @confirm="handleConfirm"
    >
      <Button variant="outlined" color="red">Delete sprint</Button>
    </Popover>
    <Paragraph size="sm" color="gray-600">{{ status }}</Paragraph>
  </Flex>
</template>
