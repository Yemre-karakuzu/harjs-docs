<script setup lang="ts">
import { Layout } from "@harjs/vue-ui";
</script>

<template>
  <div class="layout-structure-frame">
    <Layout class="is-wireframe" :header-height="44">
      <Layout.Header>Header</Layout.Header>
      <Layout.Content><Layout.Section full-width>Content</Layout.Section></Layout.Content>
      <Layout.Footer>Footer</Layout.Footer>
    </Layout>
  </div>
</template>
