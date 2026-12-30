<script setup lang="ts">
import { Splitter } from "@harjs/vue-ui";

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";
</script>

<template>
  <Splitter style="height: 240px" :config="{ locale: 'en' }">
    <Splitter.Panel :config="{ defaultSize: '200px', minSize: '120px', maxSize: '20rem' }">
      <div :style="PANE">Keeps its width</div>
    </Splitter.Panel>
    <Splitter.Panel>
      <div :style="PANE">Takes the rest</div>
    </Splitter.Panel>
  </Splitter>
</template>
