<script setup lang="ts">
import { ref } from "vue";
import { Select } from "@harjs/vue-ui";
import type { Option } from "@harjs/vue-ui/types";

const options: Option[] = [
  { value: "react", text: "React" },
  { value: "vue", text: "Vue" },
  { value: "svelte", text: "Svelte" },
];

const value = ref<Option>();
</script>

<template>
  <Select
    v-model="value"
    placeholder="Framework"
    :options="options"
    :validation="value ? undefined : { text: 'This field is required' }"
  />
</template>
