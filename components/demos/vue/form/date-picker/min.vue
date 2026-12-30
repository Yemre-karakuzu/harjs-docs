<script setup lang="ts">
import { ref } from "vue";
import { DatePicker, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const start = ref("");
const end = ref("");
const startTime = ref("");
const endTime = ref("");
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-32)" width="min(100%, 420px)">
    <Flex flex-direction="column" gap="var(--space-16)" width="100%">
      <DatePicker v-model="start" placeholder="Start date" />
      <DatePicker v-model="end" placeholder="End date" :min="start" />
    </Flex>
    <Flex flex-direction="column" gap="var(--space-16)" width="100%">
      <DatePicker v-model="startTime" placeholder="Start date and time" :config="{ isClock: true }" />
      <DatePicker v-model="endTime" placeholder="End date and time" :min="startTime" :config="{ isClock: true }" />
    </Flex>
  </Flex>
</template>
