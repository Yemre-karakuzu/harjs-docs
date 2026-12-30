<script setup lang="ts">
import { ref } from "vue";
import { Button, GridSystem, Modal, ToggleTip, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const open = ref(false);
</script>

<template>
  <Button variant="outlined" color="gray" @click="open = true">Open modal</Button>
  <Modal v-model:open="open" title="Delete workspace" size="sm">
    <Flex align-items="center" gap="var(--space-4)">
      <Paragraph size="sm">Backups are kept for 30 days.</Paragraph>
      <ToggleTip size="xs" content="Contact support to restore a backup." :config="{ locale: 'en' }" />
    </Flex>
  </Modal>
</template>
