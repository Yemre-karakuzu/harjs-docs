<script setup lang="ts">
import { ref } from "vue";
import { DatePicker, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const row = ref({ start: "", end: "" });
const column = ref({ start: "", end: "" });
const withTime = ref({ start: "", end: "" });
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="min(100%, 420px)">
    <DatePicker v-model="row" multiple direction="row" placeholder="Horizontal" />
    <DatePicker v-model="column" multiple direction="column" placeholder="Vertical" />
    <DatePicker
      v-model="withTime"
      multiple
      direction="row"
      placeholder="Date and time range"
      :config="{ isClock: true }"
    />
  </Flex>
</template>
