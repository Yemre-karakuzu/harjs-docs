<script setup lang="ts">
import { ref } from "vue";
import { SearchField } from "@harjs/vue-ui";

const query = ref("");
</script>

<template>
  <SearchField v-model="query" placeholder="Search resources..." :config="{ locale: 'en' }" />
</template>
