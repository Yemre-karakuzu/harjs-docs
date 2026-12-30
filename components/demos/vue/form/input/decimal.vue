<script setup lang="ts">
import { ref } from "vue";
import { Input } from "@harjs/vue-ui";

const value = ref("");
</script>

<template>
  <Input.Decimal v-model="value" locale="tr-TR" placeholder="Amount" />
</template>
