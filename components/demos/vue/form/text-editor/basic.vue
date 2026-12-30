<script setup lang="ts">
import { ref } from "vue";
import { TextEditor } from "@harjs/vue-ui";

const value = ref("<p>Hello world</p>");
</script>

<template>
  <TextEditor v-model="value" placeholder="Write something" :height="200" :config="{ locale: 'en' }" />
</template>
