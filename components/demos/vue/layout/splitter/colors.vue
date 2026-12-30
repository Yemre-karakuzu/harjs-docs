<script setup lang="ts">
import { Splitter } from "@harjs/vue-ui";

const COLORS = ["primary", "gray", "red", "green", "blue", "purple"] as const;

const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";
</script>

<template>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 16px; width: 100%">
    <Splitter v-for="color in COLORS" :key="color" :color="color" style="height: 120px" :config="{ locale: 'en' }">
      <Splitter.Panel>
        <div :style="PANE">
          {{ color }}
        </div>
      </Splitter.Panel>
      <Splitter.Panel>
        <div :style="PANE">B</div>
      </Splitter.Panel>
    </Splitter>
  </div>
</template>
