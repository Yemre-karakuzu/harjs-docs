<script setup lang="ts">
import { ref } from "vue";
import { Input } from "@harjs/vue-ui";

const value = ref("");
</script>

<template>
  <Input.Pin v-model="value" :character="4" />
</template>
