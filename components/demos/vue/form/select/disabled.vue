<script setup lang="ts">
import { GridSystem, Select } from "@harjs/vue-ui";
import type { Option } from "@harjs/vue-ui/types";

const { Flex } = GridSystem;

const options: Option[] = [
  { value: "a", text: "Option A" },
  { value: "b", text: "Option B" },
];
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Select placeholder="Disabled" :options="options" :model-value="undefined" disabled />
    <Select placeholder="Disabled with value" :options="options" :model-value="options[0]" disabled />
  </Flex>
</template>
