<script setup lang="ts">
import { ref } from "vue";
import { Button, Slider } from "@harjs/vue-ui";

const result = ref("");

const handleSubmit = (event: Event) => {
  const data = new FormData(event.currentTarget as HTMLFormElement);
  result.value = `volume: ${data.get("volume")}, price: ${data.getAll("price").join(" – ")}`;
};
</script>

<template>
  <form style="display: grid; gap: 24px; width: 100%; max-width: 400px" @submit.prevent="handleSubmit">
    <Slider name="volume" label="Volume" :default-value="40" :config="{ showValue: true, locale: 'en' }" />
    <Slider multiple name="price" label="Price" :default-value="[20, 80]" :config="{ showValue: true, locale: 'en' }" />
    <div style="display: flex; align-items: center; gap: 16px">
      <Button type="submit" size="sm">Submit</Button>
      <span>{{ result }}</span>
    </div>
  </form>
</template>
