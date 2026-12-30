<script setup lang="ts">
import { Button, EmptyState } from "@harjs/vue-ui";
</script>

<template>
  <EmptyState
    illustration="search"
    title="No results found"
    description="Try a different keyword or clear the filters."
  >
    <template #action><Button size="sm" variant="outlined" color="gray">Clear filters</Button></template>
  </EmptyState>
</template>
