<script setup lang="ts">
import { ref } from "vue";
import { Button, GridSystem, Modal, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const open = ref(false);
</script>

<template>
  <Button variant="outlined" color="primary" @click="open = true">Open with footer</Button>
  <Modal v-model:open="open" title="Publish Aurora" size="md">
    <Paragraph>The production slot is yours. Publishing ships the current draft to harjs.design</Paragraph>
    <template #footer>
      <Flex gap="var(--space-8)">
        <Button variant="outlined" color="gray" @click="open = false">Cancel</Button>
        <Button color="primary" @click="open = false">Publish</Button>
      </Flex>
    </template>
  </Modal>
</template>
