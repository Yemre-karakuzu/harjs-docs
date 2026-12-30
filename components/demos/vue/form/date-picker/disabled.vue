<script setup lang="ts">
import { DatePicker, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="min(100%, 280px)">
    <DatePicker placeholder="Disabled" model-value="" disabled />
    <DatePicker multiple direction="row" placeholder="Disabled range" :model-value="{ start: '', end: '' }" disabled />
  </Flex>
</template>
