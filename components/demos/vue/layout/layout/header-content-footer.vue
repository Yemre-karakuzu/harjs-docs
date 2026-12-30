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
  <div class="layout-demo" style="height: 280px">
    <Layout name="docs-layout-hcf" :header-height="56">
      <Layout.Header>
        <strong style="font-size: 14px; flex-shrink: 0">HarJS</strong>
        <Menu variant="horizontal" :data="data" />
        <template #actions><span style="font-size: 13px; color: var(--gray-500)">Account</span></template>
      </Layout.Header>
      <Layout.Content>
        <Layout.Section>
          <p style="margin: 0; font-size: 14px; line-height: 1.55; max-width: 42rem">
            Top navigation with header, content, and footer. No sider — the first-level menu sits in the header.
          </p>
        </Layout.Section>
      </Layout.Content>
      <Layout.Footer><span style="font-size: 12px; color: var(--gray-500)">© HarJS</span></Layout.Footer>
    </Layout>
  </div>
</template>
