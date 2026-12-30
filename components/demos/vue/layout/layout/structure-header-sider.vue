<script setup lang="ts">
import { Layout } from "@harjs/vue-ui";
</script>

<template>
  <div class="layout-structure-frame">
    <Layout
      class="is-wireframe"
      name="docs-struct-header-sider"
      :sider-width="96"
      :collapsed-width="96"
      :header-height="44"
    >
      <Layout.Header>Header</Layout.Header>
      <Layout>
        <Layout.Sider :collapsible="false">Sider</Layout.Sider>
        <Layout.Content><Layout.Section full-width>Content</Layout.Section></Layout.Content>
      </Layout>
    </Layout>
  </div>
</template>
