<script setup lang="ts">
import { ref } from "vue";
import { Splitter, Switch } from "@harjs/vue-ui";

const left = ref(true);
const right = ref(true);
const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";
</script>

<template>
  <div style="display: flex; flex-direction: column; align-items: flex-start; gap: 16px; width: 100%">
    <div style="display: flex; gap: 24px">
      <Switch v-model="left" label="Left panel" />
      <Switch v-model="right" label="Right panel" />
    </div>
    <Splitter style="height: 240px" :config="{ locale: 'en' }">
      <Splitter.Panel v-if="left" key="left" :config="{ defaultSize: 25, minSize: 15 }">
        <div :style="PANE">Left</div>
      </Splitter.Panel>
      <Splitter.Panel key="center" :config="{ minSize: 30 }"><div :style="PANE">Center</div></Splitter.Panel>
      <Splitter.Panel v-if="right" key="right" :config="{ defaultSize: 25, minSize: 15 }">
        <div :style="PANE">Right</div>
      </Splitter.Panel>
    </Splitter>
  </div>
</template>
