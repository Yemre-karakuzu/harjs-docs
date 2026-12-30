<script setup lang="ts">
import { h, ref } from "vue";
import { Button, Chip, GridSystem, Icon, Layout, Menu, Popover, SearchField, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const data = [
  { key: "dashboard", render: "Dashboard", icon: h(Icon, { icon: "Front", size: 16, fill: "currentColor" }) },
  { key: "projects", render: "Projects", icon: h(Icon, { icon: "Document", size: 16, fill: "currentColor" }) },
  { key: "settings", render: "Settings", icon: h(Icon, { icon: "Filter", size: 16, fill: "currentColor" }) },
];

const query = ref("");

const NOTIFICATIONS = [
  { id: "brief", title: "Lina approved the Q3 brief", time: "2m ago", unread: true },
  { id: "deploy", title: "Staging deploy finished", time: "1h ago", unread: true },
  { id: "comment", title: "New comment on Atlas", time: "Yesterday", unread: false },
];
</script>

<template>
  <div class="layout-demo" style="height: 320px">
    <Layout name="docs-layout-header-actions">
      <Layout.Sider>
        <template #logo><strong>HarJS</strong></template>
        <template #logo-mini><strong>H</strong></template>
        <Menu :data="data" />
        <template #footer>v1.0.0</template>
      </Layout.Sider>
      <Layout.Content>
        <Layout.Header>
          <strong style="font-size: 14px">Workspace</strong>
          <div class="layout-header-search">
            <SearchField
              v-model="query"
              size="sm"
              style="width: 100%; min-width: 0"
              placeholder="Search projects…"
              aria-label="Search projects"
            />
          </div>
          <template #actions>
            <div class="layout-header-toolbar">
              <div class="layout-header-search-button">
                <Popover title="Search">
                  <template #content>
                    <SearchField
                      v-model="query"
                      size="sm"
                      style="width: 100%; min-width: 0"
                      placeholder="Search projects…"
                      aria-label="Search projects"
                    />
                  </template>
                  <Button
                    size="sm"
                    variant="borderless"
                    color="gray"
                    shape="square"
                    aria-label="Search projects"
                    :icon="{ element: h(Icon, { icon: 'MagnifyingGlass', size: 16 }) }"
                  />
                </Popover>
              </div>
              <div class="layout-header-notify">
                <Popover title="Notifications">
                  <template #content>
                    <Flex flex-direction="column" gap="var(--space-12)">
                      <Flex v-for="item in NOTIFICATIONS" :key="item.id" gap="var(--space-8)">
                        <Chip :color="item.unread ? 'blue' : 'gray'" size="xs" :text="item.time" />
                        <Paragraph size="sm" style="margin: 0">{{ item.title }}</Paragraph>
                      </Flex>
                    </Flex>
                  </template>
                  <Button
                    size="sm"
                    variant="borderless"
                    color="gray"
                    shape="square"
                    aria-label="Open notifications"
                    :icon="{ element: h(Icon, { icon: 'Inbox-Fill', size: 16, fill: 'currentColor' }) }"
                  />
                </Popover>
                <span class="layout-header-notify-dot" aria-hidden="true" />
              </div>
              <Popover title="Kaan">
                <template #content>
                  <Flex flex-direction="column" gap="var(--space-8)">
                    <Paragraph size="sm" color="gray-600" style="margin: 0">kaan@harjs.design</Paragraph>
                    <Button
                      align="left"
                      size="sm"
                      variant="borderless"
                      color="gray"
                      full-width
                      :icon="{
                        element: h(Icon, { icon: 'Filter', size: 14, fill: 'currentColor' }),
                        position: 'start',
                      }"
                    >
                      Settings
                    </Button>
                    <Button
                      align="left"
                      size="sm"
                      variant="borderless"
                      color="gray"
                      full-width
                      :icon="{
                        element: h(Icon, { icon: 'Export', size: 14, fill: 'currentColor' }),
                        position: 'start',
                      }"
                    >
                      Sign out
                    </Button>
                  </Flex>
                </template>
                <Button size="sm" shape="circle" color="primary" aria-label="Open account menu">KA</Button>
              </Popover>
            </div>
          </template>
        </Layout.Header>
        <Layout.Section>
          <p style="margin: 0; font-size: 14px; line-height: 1.5">
            Search jumps to a project. The inbox lists mentions and deploys. The avatar opens account settings.
          </p>
        </Layout.Section>
        <Layout.Footer><span style="font-size: 12px">© HarJS</span></Layout.Footer>
      </Layout.Content>
    </Layout>
  </div>
</template>
