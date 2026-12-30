<script setup lang="ts">
import { ref } from "vue";
import { Pagination } from "@harjs/vue-ui";

const page = ref(37);
const perPage = ref(10);
</script>

<template>
  <Pagination v-model="page" v-model:per-page="perPage" :total-records="1200" locale="en" show-quick-jumper />
</template>
