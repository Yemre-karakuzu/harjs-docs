<script setup lang="ts">
import { Icon, Splitter, Tabs, TreeView } from "@harjs/vue-ui";

type File = { id: string; title: string; subitems?: File[] };

const files: File[] = [
  {
    id: "src",
    title: "src",
    subitems: [
      { id: "app", title: "App.tsx" },
      { id: "index", title: "index.tsx" },
    ],
  },
  { id: "package", title: "package.json" },
];

const code = `export function greet(name: string) {
  return "Hello " + name;
}`;
const CODE = "margin: 0; padding: 16px; font-size: 13px";
</script>

<template>
  <Splitter style="height: 400px" :config="{ locale: 'en' }">
    <Splitter.Panel :config="{ defaultSize: '200px', minSize: '140px', collapsible: true }">
      <div style="padding: 12px">
        <TreeView
          size="sm"
          :data="files"
          :item-key="(item) => item.id"
          default-expanded
          default-value="app"
          :config="{ locale: 'en' }"
        >
          <template #item="{ item, group }">
            <Icon :icon="group ? 'Folder' : 'FileCode'" />
            {{ item.title }}
          </template>
        </TreeView>
      </div>
    </Splitter.Panel>
    <Splitter.Panel :config="{ minSize: 30 }">
      <Splitter orientation="vertical" variant="borderless" :config="{ locale: 'en' }">
        <Splitter.Panel :config="{ defaultSize: 65, minSize: 20 }">
          <pre :style="CODE">{{ code }}</pre>
        </Splitter.Panel>
        <Splitter.Panel :config="{ minSize: 25, collapsible: true }">
          <Tabs name="splitter-workspace" :tabs="[{ title: 'Terminal' }, { title: 'Problems' }]">
            <template #default="{ index }">
              <pre v-if="index === 0" :style="CODE">$ npm run dev</pre>
              <div v-else style="padding: 16px">No problems found.</div>
            </template>
          </Tabs>
        </Splitter.Panel>
      </Splitter>
    </Splitter.Panel>
  </Splitter>
</template>
