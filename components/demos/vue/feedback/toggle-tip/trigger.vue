<script setup lang="ts">
import { Button, ToggleTip } from "@harjs/vue-ui";
</script>

<template>
  <ToggleTip content="Exports are ready within a few minutes." :config="{ locale: 'en' }">
    <Button variant="outlined" color="gray">How long does it take?</Button>
  </ToggleTip>
</template>
