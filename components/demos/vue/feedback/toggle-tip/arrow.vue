<script setup lang="ts">
import { Button, ToggleTip } from "@harjs/vue-ui";
</script>

<template>
  <ToggleTip content="The arrow points to the button." :config="{ arrow: true, locale: 'en' }">
    <Button variant="outlined" color="gray">Show arrow</Button>
  </ToggleTip>
</template>
