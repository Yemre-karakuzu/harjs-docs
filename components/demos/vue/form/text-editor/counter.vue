<script setup lang="ts">
import { ref } from "vue";
import { TextEditor } from "@harjs/vue-ui";

const value = ref("<p>A short summary of the task.</p>");
</script>

<template>
  <TextEditor v-model="value" placeholder="Summary" :height="160" :config="{ counter: { max: 120 }, locale: 'en' }" />
</template>
