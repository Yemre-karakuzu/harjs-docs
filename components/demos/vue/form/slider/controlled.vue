<script setup lang="ts">
import { ref } from "vue";
import { Button, Slider } from "@harjs/vue-ui";

const volume = ref(40);
</script>

<template>
  <div style="display: grid; gap: 24px; width: 100%; max-width: 400px">
    <Slider v-model="volume" label="Volume" :config="{ showValue: true, locale: 'en' }" />
    <Button.Group size="sm">
      <Button @click="volume = 0">Mute</Button>
      <Button @click="volume = 100">Max</Button>
    </Button.Group>
  </div>
</template>
