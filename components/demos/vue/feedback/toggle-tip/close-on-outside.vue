<script setup lang="ts">
import { Button, ToggleTip } from "@harjs/vue-ui";
</script>

<template>
  <ToggleTip
    content="Click the button again or press Escape to close."
    :config="{ close: { outside: false }, locale: 'en' }"
  >
    <Button variant="outlined" color="gray">Stays open on outside click</Button>
  </ToggleTip>
</template>
