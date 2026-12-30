<script setup lang="ts">
import { h, ref } from "vue";
import { Button, Icon, Layout, Menu } from "@harjs/vue-ui";

const data = [
  { key: "dashboard", render: "Dashboard", icon: h(Icon, { icon: "Front", size: 16, fill: "currentColor" }) },
  { key: "projects", render: "Projects", icon: h(Icon, { icon: "Document", size: 16, fill: "currentColor" }) },
  { key: "settings", render: "Settings", icon: h(Icon, { icon: "Filter", size: 16, fill: "currentColor" }) },
];

const collapsed = ref(false);
</script>

<template>
  <div class="layout-demo" style="height: 320px">
    <Layout name="docs-layout-custom-trigger">
      <Layout.Sider v-model:collapsed="collapsed" :trigger="null">
        <template #logo><strong>HarJS</strong></template>
        <template #logo-mini><strong>H</strong></template>
        <Menu :data="data" />
        <template #footer>v1.0.0</template>
      </Layout.Sider>
      <Layout.Content>
        <Layout.Header>
          <span style="display: inline-flex; align-items: center; gap: 8px">
            <Button
              class="layout-desktop-trigger"
              size="sm"
              variant="borderless"
              color="gray"
              shape="square"
              :aria-label="collapsed ? 'Expand navigation' : 'Collapse navigation'"
              :icon="{ element: h(Icon, { icon: 'BulletList', size: 18, fill: 'currentColor' }) }"
              @click="collapsed = !collapsed"
            />
            <strong style="font-size: 14px">Workspace</strong>
          </span>
          <template #actions><span style="font-size: 13px">Actions</span></template>
        </Layout.Header>
        <Layout.Section>
          <p style="margin: 0; font-size: 14px; line-height: 1.5">
            Pass
            <code>:trigger="null"</code>
            to hide the pin control, then drive
            <code>collapsed</code>
            from a header button.
          </p>
        </Layout.Section>
        <Layout.Footer><span style="font-size: 12px">© HarJS</span></Layout.Footer>
      </Layout.Content>
    </Layout>
  </div>
</template>
