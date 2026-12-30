<script setup lang="ts">
import { ref } from "vue";
import { Select } from "@harjs/vue-ui";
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
</script>

<template>
  <Select v-model="value" multiple placeholder="Languages" :options="options" />
</template>
