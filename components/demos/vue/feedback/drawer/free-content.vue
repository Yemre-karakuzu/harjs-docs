<script setup lang="ts">
import { ref } from "vue";
import { Button, Drawer, GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Title, Paragraph } = Typography;

const open = ref(false);
</script>

<template>
  <Button variant="outlined" color="primary" @click="open = true">Open flush panel</Button>
  <Drawer v-model:open="open" title="Activity" size="md" :config="{ freeContent: true }">
    <div style="padding: var(--space-20)">
      <Flex flex-direction="column" gap="var(--space-16)">
        <Title size="sm">Today</Title>
        <Paragraph>Deploy aurora-web to production. Checks passed in 4 minutes.</Paragraph>
        <Paragraph color="gray-500">Padding is yours when `freeContent` is on.</Paragraph>
      </Flex>
    </div>
  </Drawer>
</template>
