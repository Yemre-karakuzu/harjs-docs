<script setup lang="ts">
import { Splitter } from "@harjs/vue-ui";

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";
</script>

<template>
  <Splitter style="height: 320px" :config="{ locale: 'en' }">
    <Splitter.Panel :config="{ defaultSize: 40, minSize: 15 }">
      <div :style="PANE">A</div>
    </Splitter.Panel>
    <Splitter.Panel :config="{ minSize: 15 }">
      <Splitter orientation="vertical" variant="borderless" :config="{ locale: 'en' }">
        <Splitter.Panel :config="{ minSize: 15 }">
          <div :style="PANE">B1</div>
        </Splitter.Panel>
        <Splitter.Panel :config="{ minSize: 15 }">
          <div :style="PANE">B2</div>
        </Splitter.Panel>
      </Splitter>
    </Splitter.Panel>
  </Splitter>
</template>
