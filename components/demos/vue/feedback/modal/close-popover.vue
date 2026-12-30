<script setup lang="ts">
import { ref } from "vue";
import { Button, Modal, Typography } from "@harjs/vue-ui";

const { Paragraph } = Typography;

const open = ref(false);
</script>

<template>
  <Button variant="outlined" color="primary" @click="open = true">Open with confirm close</Button>
  <Modal
    v-model:open="open"
    title="Edit draft"
    size="md"
    :close-popover="{
      title: 'Discard draft?',
      message: 'Unsaved changes will be lost.',
      onConfirm: (confirm) => {
        if (confirm) open = false;
      },
      config: { buttons: { okay: 'Discard', cancel: 'Keep editing' } },
    }"
  >
    <Paragraph>The header close control opens a Popover first. Confirming Discard sets `open` to `false`.</Paragraph>
  </Modal>
</template>
