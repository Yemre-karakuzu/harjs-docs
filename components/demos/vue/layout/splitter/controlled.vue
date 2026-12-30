<script setup lang="ts">
import { ref } from "vue";
import { Button, Splitter } from "@harjs/vue-ui";
import type { SplitterSize } from "@harjs/vue-ui/types";

const sizes = ref<SplitterSize[]>([50, 50]);
const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";
</script>

<template>
  <div style="display: flex; flex-direction: column; align-items: flex-start; gap: 16px; width: 100%">
    <Button.Group>
      <Button variant="outlined" color="gray" size="sm" @click="sizes = [30, 70]">30 / 70</Button>
      <Button variant="outlined" color="gray" size="sm" @click="sizes = [50, 50]">50 / 50</Button>
    </Button.Group>
    <Splitter v-model:sizes="sizes" style="height: 240px" :config="{ locale: 'en' }">
      <Splitter.Panel :config="{ minSize: 10 }">
        <div :style="PANE">{{ sizes[0] }}%</div>
      </Splitter.Panel>
      <Splitter.Panel :config="{ minSize: 10 }">
        <div :style="PANE">{{ sizes[1] }}%</div>
      </Splitter.Panel>
    </Splitter>
  </div>
</template>
