<script setup lang="ts">
import { ref } from "vue";
import { Pagination } from "@harjs/vue-ui";

const page = ref(6);
const perPage = ref(10);
</script>

<template>
  <div style="max-width: 22rem">
    <Pagination v-model="page" v-model:per-page="perPage" :total-records="400" locale="en" />
  </div>
</template>
