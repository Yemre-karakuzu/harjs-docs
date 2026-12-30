<script setup lang="ts">
import { h, onMounted } from "vue";
import { Icon, Layout, Menu } from "@harjs/vue-ui";

const data = [
  { key: "dashboard", render: "Dashboard", icon: h(Icon, { icon: "Front", size: 16, fill: "currentColor" }) },
  { key: "projects", render: "Projects", icon: h(Icon, { icon: "Document", size: 16, fill: "currentColor" }) },
  { key: "settings", render: "Settings", icon: h(Icon, { icon: "Filter", size: 16, fill: "currentColor" }) },
];

const theme = {
  selected: {
    color: "var(--white)",
    backgroundColor: "var(--blue-600)",
    ringColor: "color-mix(in srgb, var(--blue-600) 25%, transparent)",
  },
};

// Menu seçimi sessionStorage'dan okur; örnek bir öğe seçili başlasın
onMounted(() => {
  sessionStorage.setItem("selected-menu-item", "dashboard");
  window.dispatchEvent(new Event("selectedMenuItem"));
});
</script>

<template>
  <div class="layout-demo" style="height: 320px">
    <Layout
      name="docs-layout-selected-colors"
      :theme="{
        sider: {
          background: 'var(--color-background-default)',
          borderColor: 'light-dark(var(--gray-200), var(--gray-800))',
        },
      }"
    >
      <Layout.Sider>
        <template #logo><strong>HarJS</strong></template>
        <template #logo-mini><strong>H</strong></template>
        <Menu :data="data" :theme="theme" />
        <template #footer>v1.0.0</template>
      </Layout.Sider>
      <Layout.Content>
        <Layout.Header>
          <strong style="font-size: 14px">Workspace</strong>
          <template #actions><span style="font-size: 13px">Actions</span></template>
        </Layout.Header>
        <Layout.Section>
          <p style="margin: 0; font-size: 14px; line-height: 1.5">
            The
            <code>Layout.Section</code>
            region holds the page content. Theme tokens cascade from the root
            <code>Layout</code>
            via CSS variables.
          </p>
        </Layout.Section>
        <Layout.Footer><span style="font-size: 12px">© HarJS</span></Layout.Footer>
      </Layout.Content>
    </Layout>
  </div>
</template>
