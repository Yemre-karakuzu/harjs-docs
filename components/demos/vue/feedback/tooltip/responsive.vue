<script setup lang="ts">
import { Button, Tooltip } from "@harjs/vue-ui";
</script>

<template>
  <div style="display: flex; justify-content: space-between; width: 100%; max-width: 22rem">
    <Tooltip text="Flips when the left edge has no room" direction="left">
      <Button variant="outlined" color="primary">Left edge</Button>
    </Tooltip>
    <Tooltip text="Stays inside the viewport near the right edge" direction="right">
      <Button variant="outlined" color="primary">Right edge</Button>
    </Tooltip>
  </div>
</template>
