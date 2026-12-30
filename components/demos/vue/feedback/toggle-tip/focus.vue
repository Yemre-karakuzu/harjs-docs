<script setup lang="ts">
import { Button, ToggleTip } from "@harjs/vue-ui";
</script>

<template>
  <ToggleTip content="Focus stays on the button." :config="{ focus: { auto: false }, locale: 'en' }">
    <Button variant="outlined" color="gray">Keep focus here</Button>
  </ToggleTip>
</template>
