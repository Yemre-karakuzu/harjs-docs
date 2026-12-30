<script setup lang="ts">
import { ref } from "vue";
import { Button, Drawer, GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const SIZES = ["sm", "md", "lg", "2xl", "full"] as const;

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
    <Drawer v-model:open="open" :title="`Size ${size}`" :size="size">
      <Paragraph>
        `size` sets the panel width. `sm` through `2xl` are fixed. `3xl`–`full` are viewport percentages.
      </Paragraph>
    </Drawer>
  </Flex>
</template>
