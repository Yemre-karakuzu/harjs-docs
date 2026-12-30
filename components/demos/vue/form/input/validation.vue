<script setup lang="ts">
import { Input } from "@harjs/vue-ui";
</script>

<template>
  <Input placeholder="Username" :validation="{ text: 'Username is required' }" />
</template>
