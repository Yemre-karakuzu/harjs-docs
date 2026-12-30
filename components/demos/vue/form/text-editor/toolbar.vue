<script setup lang="ts">
import { ref } from "vue";
import { TextEditor } from "@harjs/vue-ui";

const value = ref("<p>Notes without formatting tools.</p>");
</script>

<template>
  <TextEditor v-model="value" placeholder="Notes" :height="160" :toolbar="false" :config="{ locale: 'en' }" />
</template>
