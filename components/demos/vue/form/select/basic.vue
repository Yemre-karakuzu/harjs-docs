<script setup lang="ts">
import { ref } from "vue";
import { Select } from "@harjs/vue-ui";
import type { Option } from "@harjs/vue-ui/types";

const options: Option[] = [
  { value: "react", text: "React" },
  { value: "vue", text: "Vue" },
  { value: "svelte", text: "Svelte" },
  { value: "angular", text: "Angular" },
];

const value = ref<Option>();
</script>

<template>
  <Select v-model="value" label="Framework" placeholder="Choose a framework" required :options="options" />
</template>
