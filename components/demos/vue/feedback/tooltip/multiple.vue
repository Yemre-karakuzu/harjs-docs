<script setup lang="ts">
import { Button, Tooltip } from "@harjs/vue-ui";
</script>

<template>
  <Tooltip :text="['First information', 'Second information', 'Third information']">
    <Button variant="outlined" color="primary">Multiple lines</Button>
  </Tooltip>
</template>
