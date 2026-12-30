<script setup lang="ts">
import { ref } from "vue";
import { Input } from "@harjs/vue-ui";

const tags = ref<string[]>(["Vue", "TypeScript"]);
</script>

<template>
  <Input.Tags v-model="tags" label="Skills" placeholder="Add a skill" :config="{ editable: true }" />
</template>
