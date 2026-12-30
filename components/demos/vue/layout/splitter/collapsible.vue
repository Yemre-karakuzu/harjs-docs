<script setup lang="ts">
import { defineComponent, h, ref } from "vue";
import { Button, Icon, Menu, Splitter, useSplitter } from "@harjs/vue-ui";

const data = [
  { key: "home", render: "Home", icon: h(Icon, { icon: "Front", size: 16 }) },
  { key: "team", render: "Team", icon: h(Icon, { icon: "UsersThree", size: 16 }) },
  { key: "calendar", render: "Calendar", icon: h(Icon, { icon: "Calendar", size: 16 }) },
];

const sidebarCollapsed = ref(false);

// useSplitter yalnız Splitter'ın içindeki bir bileşende çalışır
const ToggleButton = defineComponent(() => {
  const { collapsed, toggle } = useSplitter();

  return () =>
    h(Button, { variant: "outlined", color: "gray", size: "sm", onClick: () => toggle(0) }, () =>
      collapsed.value[0] ? "Open sidebar" : "Close sidebar",
    );
});
const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";
</script>

<template>
  <Splitter style="height: 280px" :config="{ locale: 'en' }">
    <Splitter.Panel
      :config="{ defaultSize: '220px', minSize: '160px', collapsible: true, collapsedSize: '56px' }"
      @collapse="(collapsed) => (sidebarCollapsed = collapsed)"
    >
      <div v-if="sidebarCollapsed" style="display: grid; justify-items: center; gap: 24px; padding-block: 20px">
        <span v-for="item in data" :key="item.key" role="img" :aria-label="item.render">
          <component :is="item.icon" />
        </span>
      </div>
      <Menu v-else :data="data" />
    </Splitter.Panel>
    <Splitter.Panel :config="{ minSize: 30 }">
      <div :style="PANE"><ToggleButton /></div>
    </Splitter.Panel>
  </Splitter>
</template>
