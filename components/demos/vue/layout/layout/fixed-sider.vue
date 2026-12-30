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
  <div class="layout-demo" style="height: 360px">
    <Layout name="docs-layout-fixed-sider" :sticky-header="false" sticky-sider>
      <Layout.Sider>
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
          <p style="margin: 0 0 12px; font-size: 14px; line-height: 1.5">
            Sticky sider keeps navigation in view while content scrolls.
          </p>
          <p
            v-for="item in 18"
            :key="item"
            style="margin: 0 0 12px; font-size: 14px; line-height: 1.6; color: var(--gray-600)"
          >
            Block {{ item }}. Long content to demonstrate a fixed sider beside a scrolling workspace.
          </p>
        </Layout.Section>
        <Layout.Footer><span style="font-size: 12px">© HarJS</span></Layout.Footer>
      </Layout.Content>
    </Layout>
  </div>
</template>
