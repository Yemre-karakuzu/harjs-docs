<script setup lang="ts">
import { ref } from "vue";
import { Input } from "@harjs/vue-ui";

const tags = ref<string[]>(["Istanbul", "Ankara"]);
</script>

<template>
  <Input.Tags v-model="tags" label="Cities (up to 3)" placeholder="Add a city" :max="3" :maxlength="12" />
</template>
