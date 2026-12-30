<script setup lang="ts">
import { h } from "vue";
import { Icon, TreeView } from "@harjs/vue-ui";

type Media = { id: string; title: string; kind?: "FileImage" | "FileAudio" | "FileVideo"; subitems?: Media[] };

const library: Media[] = [
  {
    id: "holiday",
    title: "Summer holiday",
    subitems: [
      { id: "beach", title: "Beach at sunset", kind: "FileImage" },
      { id: "waves", title: "Sound of the waves", kind: "FileAudio" },
      { id: "diving", title: "First dive", kind: "FileVideo" },
    ],
  },
  { id: "birthday", title: "Birthday", subitems: [{ id: "cake", title: "Cutting the cake", kind: "FileVideo" }] },
];

const icons = { expand: h(Icon, { icon: "Add" }), collapse: h(Icon, { icon: "Dash" }) };
</script>

<template>
  <TreeView
    :config="{ title: 'Albums', icons, locale: 'en' }"
    :data="library"
    :item-key="(item) => item.id"
    :default-expanded="['holiday']"
  >
    <template #item="{ item }">
      <Icon :icon="item.kind ?? 'CameraReels'" />
      {{ item.title }}
    </template>
  </TreeView>
</template>
