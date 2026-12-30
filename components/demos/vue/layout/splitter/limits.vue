<script setup lang="ts">
import { Splitter } from "@harjs/vue-ui";

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";
</script>

<template>
  <Splitter style="height: 240px" :config="{ locale: 'en' }">
    <Splitter.Panel :config="{ defaultSize: 30, minSize: 20, maxSize: 60 }">
      <div :style="PANE">20% – 60%</div>
    </Splitter.Panel>
    <Splitter.Panel>
      <div :style="PANE">At least 40%</div>
    </Splitter.Panel>
  </Splitter>
</template>
