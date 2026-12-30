<script setup lang="ts">
import { Badge } from "@harjs/vue-ui";

const host = {
  display: "block",
  width: "40px",
  height: "40px",
  borderRadius: "var(--radius-8)",
  background: "light-dark(var(--gray-200), var(--gray-800))",
};
</script>

<template>
  <Badge :count="5" :config="{ offset: [10, 10] }"><span :style="host" /></Badge>
</template>
