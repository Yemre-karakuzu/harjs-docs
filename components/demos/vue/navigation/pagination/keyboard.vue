<script setup lang="ts">
import { ref } from "vue";
import { GridSystem, Pagination, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const page = ref(4);
const perPage = ref(10);
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)">
    <Pagination v-model="page" v-model:per-page="perPage" :total-records="180" locale="en" />
    <Paragraph size="sm" color="gray-600">
      Tab moves through page size, then first, previous, page numbers, next, and last. Enter or Space activates a
      control. The current page uses `aria-current="page"`. Disabled first/previous/next/last are skipped.
    </Paragraph>
  </Flex>
</template>
