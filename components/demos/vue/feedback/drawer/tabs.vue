<script setup lang="ts">
import { ref } from "vue";
import { Button, Drawer, GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const ORIENTATIONS = ["vertical", "horizontal"] as const;
const VARIANTS = ["underline", "pill", "segmented", "folder", "minimal"] as const;

const TABS = [{ title: "Overview" }, { title: "Activity" }, { title: "Settings" }];
const TEXTS = [
  "Project overview and status for the Aurora release.",
  "Comments, deploys, and review events from the last 24 hours.",
  "Workspace preferences. Changes save to this browser session.",
];

const open = ref(false);
const orientation = ref<(typeof ORIENTATIONS)[number]>("vertical");
const variant = ref<(typeof VARIANTS)[number]>("underline");

const handleOrientation = (value: (typeof ORIENTATIONS)[number]) => {
  orientation.value = value;
  open.value = true;
};

const handleVariant = (value: (typeof VARIANTS)[number]) => {
  variant.value = value;
  open.value = true;
};
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)">
    <Flex flex-wrap="wrap" align-items="center" gap="var(--space-8)">
      <Button
        v-for="value in ORIENTATIONS"
        :key="value"
        :variant="orientation === value ? 'filled' : 'outlined'"
        color="primary"
        @click="handleOrientation(value)"
      >
        {{ value[0].toUpperCase() + value.slice(1) }}
      </Button>
    </Flex>
    <Flex flex-wrap="wrap" align-items="center" gap="var(--space-8)">
      <Button
        v-for="value in VARIANTS"
        :key="value"
        :variant="variant === value ? 'filled' : 'outlined'"
        color="primary"
        @click="handleVariant(value)"
      >
        {{ value[0].toUpperCase() + value.slice(1) }}
      </Button>
    </Flex>
    <Drawer
      v-model:open="open"
      name="docs-drawer-tabs"
      title="Workspace"
      size="md"
      :tabs="TABS"
      :config="{ tabs: { orientation, variant } }"
    >
      <template #default="{ index }">
        <Paragraph>{{ TEXTS[index] }}</Paragraph>
      </template>
    </Drawer>
  </Flex>
</template>
