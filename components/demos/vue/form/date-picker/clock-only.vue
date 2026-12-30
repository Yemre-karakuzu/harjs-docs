<script setup lang="ts">
import { ref } from "vue";
import { DatePicker, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const value = ref("");
const range = ref({ start: "", end: "" });
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="min(100%, 420px)">
    <DatePicker v-model="value" placeholder="Time" :config="{ isOnlyClock: true }" />
    <DatePicker v-model="range" multiple direction="row" placeholder="Time range" :config="{ isOnlyClock: true }" />
  </Flex>
</template>
