<script setup lang="ts">
import { ref } from "vue";
import { Button, GridSystem, Popover, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const result = ref("Waiting");
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)">
    <Popover
      title="Promote to production?"
      message="Sprint 24 will go live for every workspace."
      :config="{ buttons: { okay: 'Promote', cancel: 'Keep staging' } }"
      @confirm="(confirm) => (result = confirm ? 'Promoted' : 'Kept in staging')"
    >
      <Button variant="outlined" color="primary">Promote</Button>
    </Popover>
    <Paragraph size="sm" color="gray-600">{{ result }}</Paragraph>
  </Flex>
</template>
