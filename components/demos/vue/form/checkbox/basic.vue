<script setup lang="ts">
import { ref } from "vue";
import { Checkbox } from "@harjs/vue-ui";

const checked = ref(false);
</script>

<template>
  <Checkbox
    v-model="checked"
    label="Include weekly summary"
    description="Receive a short overview of recent activity."
  />
</template>
