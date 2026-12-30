<script setup lang="ts">
import { Button, Tooltip } from "@harjs/vue-ui";
</script>

<template>
  <Tooltip
    text="The token is scoped to this workspace. Rotate it from Settings if a client is lost or a leak is suspected."
  >
    <Button variant="outlined" color="primary">Long hint</Button>
  </Tooltip>
</template>
