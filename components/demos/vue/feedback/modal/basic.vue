<script setup lang="ts">
import { ref } from "vue";
import { Button, GridSystem, Modal, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const open = ref(false);
</script>

<template>
  <Button variant="outlined" color="primary" @click="open = true">Open modal</Button>
  <Modal v-model:open="open" title="Release notes" description="Sprint 24 status for Aurora." size="md">
    <Flex flex-direction="column" gap="var(--space-12)">
      <Paragraph>
        Sprint 24 is on track. Design is signed off, the API review is in progress, and docs are catching up.
      </Paragraph>
      <Paragraph color="gray-500">Updated 2 hours ago.</Paragraph>
    </Flex>
  </Modal>
</template>
