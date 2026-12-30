<script setup lang="ts">
import { ref } from "vue";
import { GridSystem, Select } from "@harjs/vue-ui";
import type { Option } from "@harjs/vue-ui/types";

const { Flex } = GridSystem;

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

const options: Option[] = [
  { value: "react", text: "React" },
  { value: "vue", text: "Vue" },
  { value: "svelte", text: "Svelte" },
];

const values = ref<Record<string, Option | undefined>>({});
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Select
      v-for="size in sizes"
      :key="size"
      v-model="values[size]"
      :size="size"
      :placeholder="size"
      :options="options"
    />
  </Flex>
</template>
