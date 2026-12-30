<script setup lang="ts">
import { Pie } from "@harjs/vue-ui";

const traffic = [
  { value: 60, text: "Mobile" },
  { value: 30, text: "Desktop" },
  { value: 10, text: "Tablet" },
];
</script>

<template>
  <Pie title="Traffic" :data="traffic" :size="120" />
</template>
