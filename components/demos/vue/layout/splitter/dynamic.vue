<script setup lang="ts">
import { ref } from "vue";
import { Button, Splitter } from "@harjs/vue-ui";

const MAX_PANELS = 5;

const panels = ref([1, 2]);

const handleAdd = () => panels.value.push(Math.max(...panels.value) + 1);

const handleRemove = (panel: number) => {
  panels.value = panels.value.filter((item) => item !== panel);
};
const PANE =
  "display: grid; place-items: center; box-sizing: border-box; height: 100%; padding: 16px; text-align: center";
</script>

<template>
  <div style="display: flex; flex-direction: column; align-items: flex-start; gap: 16px; width: 100%">
    <Button variant="outlined" color="gray" size="sm" :disabled="panels.length === MAX_PANELS" @click="handleAdd">
      Add panel
    </Button>
    <Splitter style="height: 240px" :config="{ locale: 'en' }">
      <Splitter.Panel v-for="panel in panels" :key="panel" :config="{ minSize: 10 }">
        <div :style="PANE">
          <Button
            variant="borderless"
            color="gray"
            size="sm"
            :disabled="panels.length === 1"
            @click="handleRemove(panel)"
          >
            Remove {{ panel }}
          </Button>
        </div>
      </Splitter.Panel>
    </Splitter>
  </div>
</template>
