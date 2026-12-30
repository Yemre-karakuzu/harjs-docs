<script setup lang="ts">
import { Button, Popover } from "@harjs/vue-ui";
</script>

<template>
  <Popover
    full-width
    title="Full-width trigger"
    message="fullWidth stretches the trigger wrapper, not the floating panel."
  >
    <Button variant="outlined" color="primary" full-width>Open along the row</Button>
  </Popover>
</template>
