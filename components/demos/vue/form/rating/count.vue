<script setup lang="ts">
import { Rating } from "@harjs/vue-ui";
</script>

<template>
  <Rating :default-value="7" :config="{ count: 10, locale: 'en' }" />
</template>
