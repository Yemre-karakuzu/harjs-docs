<script setup lang="ts">
import { h } from "vue";
import { Icon, Layout, Menu } from "@harjs/vue-ui";

const data = [
  { key: "dashboard", render: "Dashboard", icon: h(Icon, { icon: "Front", size: 16, fill: "currentColor" }) },
  { key: "projects", render: "Projects", icon: h(Icon, { icon: "Document", size: 16, fill: "currentColor" }) },
  { key: "settings", render: "Settings", icon: h(Icon, { icon: "Filter", size: 16, fill: "currentColor" }) },
];
</script>

<template>
  <div class="layout-demo" style="height: 320px">
    <Layout name="docs-layout-header-sider" :sider-width="220" :header-height="56">
      <Layout.Header>
        <strong style="font-size: 14px">Documentation</strong>
        <template #actions><span style="font-size: 13px; color: var(--gray-500)">Docs</span></template>
      </Layout.Header>
      <Layout>
        <Layout.Sider collapsible><Menu :data="data" /></Layout.Sider>
        <Layout.Content>
          <Layout.Section>
            <p style="margin: 0; font-size: 14px; line-height: 1.55; max-width: 42rem">
              Full-width header with a sider below — the documentation-site pattern. Nested
              <code>Layout</code>
              becomes a row when it contains a sider.
            </p>
          </Layout.Section>
        </Layout.Content>
      </Layout>
    </Layout>
  </div>
</template>
