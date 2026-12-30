<script setup lang="ts">
import { Breadcrumb } from "@harjs/vue-ui";
</script>

<template>
  <Breadcrumb
    :items="[{ label: 'Home', href: '#home' }, { label: 'Products', href: '#products' }, { label: 'Electronics' }]"
  />
</template>
