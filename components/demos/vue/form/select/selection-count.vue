<script setup lang="ts">
import { ref } from "vue";
import { Chip, Select } from "@harjs/vue-ui";
import type { Option } from "@harjs/vue-ui/types";

const options: Option[] = [
  { value: "ts", text: "TypeScript" },
  { value: "js", text: "JavaScript" },
  { value: "py", text: "Python" },
  { value: "go", text: "Go" },
  { value: "rs", text: "Rust" },
  { value: "rb", text: "Ruby" },
  { value: "kt", text: "Kotlin" },
  { value: "sw", text: "Swift" },
];

const value = ref<Option[]>([]);

const handleDelete = (option: Option) => {
  value.value = value.value.filter((item) => item.value !== option.value);
};
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 0.75rem; width: 100%">
    <Select v-model="value" multiple selection-count placeholder="Languages" :options="options" />
    <div v-if="value.length > 0" style="display: flex; flex-wrap: wrap; gap: 0.35rem">
      <Chip
        v-for="option in value"
        :key="String(option.value)"
        :text="option.text"
        variant="filled"
        color="gray"
        size="sm"
        :border="{ radius: 'full' }"
        @delete="handleDelete(option)"
      />
    </div>
  </div>
</template>
