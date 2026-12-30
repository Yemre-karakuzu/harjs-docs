<script setup lang="ts">
import { ref } from "vue";
import { Input } from "@harjs/vue-ui";

const value = ref("");
</script>

<template>
  <Input v-model="value" placeholder="Email" />
</template>
