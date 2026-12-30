<script setup lang="ts">
import { ref } from "vue";
import { Input } from "@harjs/vue-ui";

const value = ref("");
</script>

<template>
  <Input.Textarea v-model="value" label="Message" placeholder="Write a short note" />
</template>
