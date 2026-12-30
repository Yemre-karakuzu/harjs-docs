<script setup lang="ts">
import { Breadcrumb } from "@harjs/vue-ui";
</script>

<template>
  <Breadcrumb
    :items="[
      { label: 'Home', href: '#home' },
      { label: 'Catalog', href: '#catalog' },
      { label: 'Audio', href: '#audio' },
      { label: 'Headphones' },
    ]"
  />
</template>
