<script setup lang="ts">
import { ref } from "vue";
import { Input } from "@harjs/vue-ui";

const keywords = ref<string[]>(["design system"]);
</script>

<template>
  <Input.Tags
    v-model="keywords"
    label="Keywords"
    placeholder="Type and leave the field"
    :config="{ blur: 'add', delimiter: ';' }"
  />
</template>
