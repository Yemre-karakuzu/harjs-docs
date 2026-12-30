<script setup lang="ts">
import { ref } from "vue";
import { DatePicker, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const value = ref("");
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="min(100%, 280px)">
    <DatePicker
      v-model="value"
      placeholder="Select date"
      :validation="value ? undefined : { text: 'This field is required' }"
    />
  </Flex>
</template>
