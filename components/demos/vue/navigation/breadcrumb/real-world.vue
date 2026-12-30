<script setup lang="ts">
import { Breadcrumb } from "@harjs/vue-ui";
</script>

<template>
  <Breadcrumb
    :items="[
      { label: 'Dashboard', href: '#dashboard' },
      { label: 'Projects', href: '#projects' },
      { label: 'Project A', href: '#project-a' },
      { label: 'Settings' },
    ]"
  />
</template>
