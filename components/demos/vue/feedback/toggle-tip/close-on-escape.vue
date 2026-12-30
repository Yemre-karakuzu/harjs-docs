<script setup lang="ts">
import { Button, ToggleTip } from "@harjs/vue-ui";
</script>

<template>
  <ToggleTip content="Escape does not close this one." :config="{ close: { escape: false }, locale: 'en' }">
    <Button variant="outlined" color="gray">Stays open on Escape</Button>
  </ToggleTip>
</template>
