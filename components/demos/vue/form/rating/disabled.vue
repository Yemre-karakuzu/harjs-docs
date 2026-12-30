<script setup lang="ts">
import { Rating } from "@harjs/vue-ui";
</script>

<template>
  <Rating label="Delivery" :default-value="3" disabled :config="{ locale: 'en' }" />
</template>
