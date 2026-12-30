<script setup lang="ts">
import { Splitter } from "@harjs/vue-ui";

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";
</script>

<template>
  <Splitter orientation="vertical" style="height: 280px" :config="{ locale: 'en' }">
    <Splitter.Panel>
      <div :style="PANE">A</div>
    </Splitter.Panel>
    <Splitter.Panel>
      <div :style="PANE">B</div>
    </Splitter.Panel>
  </Splitter>
</template>
