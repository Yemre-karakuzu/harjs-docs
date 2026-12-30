<script setup lang="ts">
import { ref } from "vue";
import { GridSystem, Pagination, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const page = ref(1);
const perPage = ref(5);
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-8)">
    <Pagination v-model="page" v-model:per-page="perPage" :total-records="80" locale="en" />
    <Paragraph size="sm" color="gray-600">
      Options are 5, 10, 15, 50, 75, 100, and All. Changing size returns to page 1.
    </Paragraph>
  </Flex>
</template>
