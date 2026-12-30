<script setup lang="ts">
import { Layout } from "@harjs/vue-ui";
</script>

<template>
  <div class="layout-structure-frame">
    <Layout
      class="is-wireframe"
      name="docs-struct-sider-app"
      :sider-width="96"
      :collapsed-width="96"
      :header-height="44"
    >
      <Layout.Sider :collapsible="false">Sider</Layout.Sider>
      <Layout>
        <Layout.Header>Header</Layout.Header>
        <Layout.Content><Layout.Section full-width>Content</Layout.Section></Layout.Content>
        <Layout.Footer>Footer</Layout.Footer>
      </Layout>
    </Layout>
  </div>
</template>
