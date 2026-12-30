<script setup lang="ts">
import { ref } from "vue";
import { Button, GridSystem, Modal, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const SIZES = ["xs", "sm", "md", "lg", "xl", "2xl", "full"] as const;

const open = ref(false);
const size = ref<(typeof SIZES)[number]>("md");

const handleSelect = (value: (typeof SIZES)[number]) => {
  size.value = value;
  open.value = true;
};
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-8)">
    <Button
      v-for="value in SIZES"
      :key="value"
      :variant="size === value ? 'filled' : 'outlined'"
      color="primary"
      @click="handleSelect(value)"
    >
      {{ value[0].toUpperCase() + value.slice(1) }}
    </Button>
    <Modal v-model:open="open" :title="`Size ${size}`" :size="size">
      <Paragraph>
        `size` sets the dialog width. Default is `lg` (640px). `xs` is 320px; `2xl` is 1200px. `full` fills the
        viewport.
      </Paragraph>
    </Modal>
  </Flex>
</template>
