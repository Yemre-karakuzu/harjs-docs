<script setup lang="ts">
import { Wizard } from "@harjs/vue-ui";
</script>

<template>
  <div style="height: 16rem">
    <Wizard name="docs-wizard-empty" title="Empty flow" :steps="[]" :config="{ locale: 'en' }" />
  </div>
</template>
