<script setup lang="ts">
import { ref } from "vue";
import { Button, GridSystem, Modal, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const open = ref(false);
</script>

<template>
  <Button variant="outlined" color="red" @click="open = true">Open locked overlay</Button>
  <Modal v-model:open="open" title="Confirm before leaving" size="md" disable-close-on-backdrop disable-close-on-esc>
    <Flex flex-direction="column" gap="var(--space-16)">
      <Paragraph>
        Backdrop click and Escape are off. Use the close control in the header, or Done. The close control stays in the
        header even without a title.
      </Paragraph>
      <Button color="primary" @click="open = false">Done</Button>
    </Flex>
  </Modal>
</template>
