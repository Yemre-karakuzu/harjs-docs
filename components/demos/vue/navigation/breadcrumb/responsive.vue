<script setup lang="ts">
import { Breadcrumb } from "@harjs/vue-ui";
</script>

<template>
  <div style="width: 100%; max-width: 16rem">
    <Breadcrumb
      :items="[
        { label: 'Workspace settings and billing', href: '#workspace' },
        { label: 'Access control and SSO', href: '#access' },
        { label: 'Active directory mapping' },
      ]"
    />
  </div>
</template>
