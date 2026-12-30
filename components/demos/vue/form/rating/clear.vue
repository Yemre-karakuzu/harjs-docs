<script setup lang="ts">
import { Rating } from "@harjs/vue-ui";
</script>

<template>
  <Rating :default-value="3" :config="{ clear: true, locale: 'en' }" />
</template>
