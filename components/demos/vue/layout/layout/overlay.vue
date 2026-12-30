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
    <Layout name="docs-layout-overlay" :sider-width="240" :collapsed-width="72">
      <Layout.Sider mode="overlay" default-collapsed>
        <template #logo><strong>HarJS</strong></template>
        <template #logo-mini><strong>H</strong></template>
        <Menu :data="data" />
        <template #footer>v1.0.0</template>
      </Layout.Sider>
      <Layout.Content>
        <Layout.Header>
          <strong style="font-size: 14px">Workspace</strong>
          <template #actions><span style="font-size: 13px">Actions</span></template>
        </Layout.Header>
        <Layout.Section>
          <p style="margin: 0; font-size: 14px; line-height: 1.5">
            <code>mode="overlay"</code>
            expands the sider over the content instead of pushing it. Pin or hover on desktop; below 768px it still uses
            the mobile drawer.
          </p>
        </Layout.Section>
        <Layout.Footer><span style="font-size: 12px">© HarJS</span></Layout.Footer>
      </Layout.Content>
    </Layout>
  </div>
</template>
