<script setup lang="ts">
import { Pie } from "@harjs/vue-ui";

const orders = [
  { value: 420, text: "Delivered" },
  { value: 180, text: "In transit" },
  { value: 120, text: "Preparing" },
  { value: 80, text: "Cancelled" },
];
</script>

<template>
  <Pie title="Orders" :data="orders" />
</template>
