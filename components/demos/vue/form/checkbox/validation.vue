<script setup lang="ts">
import { ref } from "vue";
import { Checkbox } from "@harjs/vue-ui";

const checked = ref(false);
</script>

<template>
  <!-- Doğrulama metni açılıp kapanırken kontrol yerinde kalsın: alan önceden ayrılır -->
  <div style="min-height: var(--space-40)">
    <Checkbox
      v-model="checked"
      label="Accept terms"
      :validation="checked ? undefined : { text: 'This field is required' }"
    />
  </div>
</template>
