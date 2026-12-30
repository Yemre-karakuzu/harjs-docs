<script setup lang="ts">
import { ref } from "vue";
import { Input } from "@harjs/vue-ui";

const value = ref("");
</script>

<template>
  <Input v-model="value" label="Email" placeholder="name@example.com" required />
</template>
