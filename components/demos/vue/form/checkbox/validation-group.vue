<script setup lang="ts">
import { computed, reactive } from "vue";
import { Checkbox } from "@harjs/vue-ui";

const values = reactive({ design: false, docs: false, a11y: false });
const hasSelection = computed(() => Object.values(values).some(Boolean));
</script>

<template>
  <!-- Doğrulama metni açılıp kapanırken kontrol yerinde kalsın: alan önceden ayrılır -->
  <div style="min-height: var(--size-160)">
    <Checkbox.Group title="Features" :validation="hasSelection ? undefined : { text: 'Select at least one option' }">
      <Checkbox v-model="values.design" label="Design system" />
      <Checkbox v-model="values.docs" label="Documentation" />
      <Checkbox v-model="values.a11y" label="Accessibility" />
    </Checkbox.Group>
  </div>
</template>
