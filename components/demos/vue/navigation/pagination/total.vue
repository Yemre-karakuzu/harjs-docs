<script setup lang="ts">
import { ref } from "vue";
import { Pagination } from "@harjs/vue-ui";

const page = ref(3);
const perPage = ref(10);
</script>

<template>
  <Pagination v-model="page" v-model:per-page="perPage" :total-records="250" locale="en" show-total />
</template>
