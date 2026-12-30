<script setup lang="ts">
import { ref } from "vue";
import { Tabs } from "@harjs/vue-ui";

const tabs = ref([
  { title: "Design", content: "Design notes.", config: { canBeClosed: true } },
  { title: "API", content: "Endpoint draft.", config: { canBeClosed: true } },
  { title: "Docs", content: "Documentation outline.", config: { canBeClosed: true } },
]);
</script>

<template>
  <Tabs name="docs-tabs-closable" :tabs="tabs" @close="(index) => tabs.splice(index, 1)" />
</template>
