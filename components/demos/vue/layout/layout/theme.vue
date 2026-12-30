<script setup lang="ts">
import { h, onMounted } from "vue";
import { Icon, Layout, Menu } from "@harjs/vue-ui";

const data = [
  { key: "dashboard", render: "Dashboard", icon: h(Icon, { icon: "Front", size: 16, fill: "currentColor" }) },
  { key: "projects", render: "Projects", icon: h(Icon, { icon: "Document", size: 16, fill: "currentColor" }) },
  { key: "settings", render: "Settings", icon: h(Icon, { icon: "Filter", size: 16, fill: "currentColor" }) },
];

const theme = {
  common: { background: "var(--primary-50)", textColor: "var(--gray-900)" },
  sider: {
    background: "var(--gray-800)",
    borderColor: "var(--gray-700)",
    textColor: "var(--gray-50)",
    lockButton: {
      background: "var(--gray-700)",
      color: "var(--gray-300)",
      shadow: "0 8px 24px -14px color-mix(in srgb, var(--black) 45%, transparent)",
    },
  },
  header: { background: "var(--white)", textColor: "var(--gray-900)" },
  content: { background: "var(--gray-50)" },
  footer: { background: "var(--white)", textColor: "var(--gray-500)" },
};

const menuTheme = {
  textColor: "var(--gray-300)",
  iconColor: "var(--gray-300)",
  hover: { backgroundColor: "var(--gray-700)", textColor: "var(--white)" },
  selected: {
    color: "var(--white)",
    backgroundColor: "var(--primary-600)",
    ringColor: "color-mix(in srgb, var(--primary-600) 35%, transparent)",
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
    <Layout name="docs-layout-theme" :theme="theme">
      <Layout.Sider>
        <template #logo><strong>HarJS</strong></template>
        <template #logo-mini><strong>H</strong></template>
        <Menu :data="data" :theme="menuTheme" />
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
