<script setup lang="ts">
import { Button, EmptyState } from "@harjs/vue-ui";
</script>

<template>
  <EmptyState illustration="inbox" title="No records yet" description="Records you create will appear here.">
    <template #action><Button size="sm">Create record</Button></template>
  </EmptyState>
</template>
