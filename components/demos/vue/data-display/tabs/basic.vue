<script setup lang="ts">
import { Tabs } from "@harjs/vue-ui";
</script>

<template>
  <Tabs
    name="docs-tabs-basic"
    :tabs="[
      { title: 'Overview', content: 'Project overview and status.' },
      { title: 'Activity', content: 'Recent comments and events.' },
      { title: 'Settings', content: 'Workspace preferences.' },
    ]"
  />
</template>
