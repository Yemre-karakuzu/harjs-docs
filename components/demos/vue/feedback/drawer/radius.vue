<script setup lang="ts">
import { ref } from "vue";
import { Button, Drawer, GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const RADII = ["0", "8", "16", "40"] as const;

const open = ref(false);
const radius = ref<(typeof RADII)[number]>("8");

const handleSelect = (value: (typeof RADII)[number]) => {
  radius.value = value;
  open.value = true;
};
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-8)">
    <Button
      v-for="value in RADII"
      :key="value"
      :variant="radius === value ? 'filled' : 'outlined'"
      color="primary"
      @click="handleSelect(value)"
    >
      {{ value }}
    </Button>
    <Drawer v-model:open="open" :title="`Radius ${radius}`" size="md" :border="{ radius }">
      <Paragraph>Radius applies to the leading corners of the panel.</Paragraph>
    </Drawer>
  </Flex>
</template>
