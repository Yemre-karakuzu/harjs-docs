<script setup lang="ts">
import { Splitter } from "@harjs/vue-ui";

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";
</script>

<template>
  <Splitter style="height: 240px" :config="{ locale: 'en' }">
    <Splitter.Panel :config="{ defaultSize: 25, minSize: 10 }">
      <div :style="PANE">A</div>
    </Splitter.Panel>
    <Splitter.Panel :config="{ minSize: 10 }">
      <div :style="PANE">B</div>
    </Splitter.Panel>
    <Splitter.Panel :config="{ defaultSize: 25, minSize: 10 }">
      <div :style="PANE">C</div>
    </Splitter.Panel>
  </Splitter>
</template>
