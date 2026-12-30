<script setup lang="ts">
import { h } from "vue";
import { Icon, Splitter } from "@harjs/vue-ui";

const HANDLES = [
  { title: "Line only", handle: { grip: false } },
  { title: "Grip only", handle: { line: false } },
  { title: "Custom icon", handle: { grip: h(Icon, { icon: "DotsThree", size: 16, style: { rotate: "90deg" } }) } },
];
const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";
</script>

<template>
  <div style="display: grid; gap: 16px; width: 100%">
    <Splitter
      v-for="{ title, handle } in HANDLES"
      :key="title"
      style="height: 120px"
      :config="{ handle, locale: 'en' }"
    >
      <Splitter.Panel>
        <div :style="PANE">{{ title }}</div>
      </Splitter.Panel>
      <Splitter.Panel><div :style="PANE">B</div></Splitter.Panel>
    </Splitter>
  </div>
</template>
