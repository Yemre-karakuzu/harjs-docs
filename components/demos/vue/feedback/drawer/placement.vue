<script setup lang="ts">
import { ref } from "vue";
import { Button, Drawer, GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const PLACEMENTS = ["right", "left"] as const;

const open = ref(false);
const placement = ref<(typeof PLACEMENTS)[number]>("right");

const handleSelect = (value: (typeof PLACEMENTS)[number]) => {
  placement.value = value;
  open.value = true;
};
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-8)">
    <Button
      v-for="value in PLACEMENTS"
      :key="value"
      :variant="placement === value ? 'filled' : 'outlined'"
      color="primary"
      @click="handleSelect(value)"
    >
      {{ value[0].toUpperCase() + value.slice(1) }}
    </Button>
    <Drawer
      v-model:open="open"
      :title="`${placement === 'left' ? 'Left' : 'Right'} panel`"
      size="md"
      :placement="placement"
    >
      <Paragraph>The panel slides from the `{{ placement }}` edge of the viewport.</Paragraph>
    </Drawer>
  </Flex>
</template>
