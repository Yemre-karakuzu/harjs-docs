<script setup lang="ts">
import { Button, Popover } from "@harjs/vue-ui";
</script>

<template>
  <div style="width: 100%; max-width: 16rem">
    <Popover
      full-width
      title="Fits the viewport"
      message="The panel clamps to the viewport with a gutter. On a narrow screen it stays on-screen instead of overflowing."
    >
      <Button variant="outlined" color="primary" full-width>Open in a narrow column</Button>
    </Popover>
  </div>
</template>
