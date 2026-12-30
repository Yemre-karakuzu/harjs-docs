<script setup lang="ts">
import { ref } from "vue";
import { GridSystem, Pagination, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const page = ref(4);
const perPage = ref(10);
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-8)">
    <Pagination v-model="page" v-model:per-page="perPage" :total-records="250" locale="en" loading />
    <Paragraph size="sm" color="gray-600">
      `loading` disables every control and keeps the layout. The current page stays visible.
    </Paragraph>
  </Flex>
</template>
