<script setup lang="ts">
import { ref } from "vue";
import { Pagination } from "@harjs/vue-ui";

const page = ref(1);
const perPage = ref(10);
</script>

<template>
  <Pagination v-model="page" v-model:per-page="perPage" :total-records="95" locale="en" />
</template>
