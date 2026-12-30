<script setup lang="ts">
import { Rating } from "@harjs/vue-ui";
</script>

<template>
  <Rating
    label="Delivery"
    description="How fast did your order arrive?"
    :default-value="4"
    :config="{ locale: 'en' }"
  />
</template>
