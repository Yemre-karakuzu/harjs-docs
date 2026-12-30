<script setup lang="ts">
import { Rating } from "@harjs/vue-ui";
</script>

<template>
  <Rating :default-value="3.5" :config="{ half: true, locale: 'en' }" />
</template>
