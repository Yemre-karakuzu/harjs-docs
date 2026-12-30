<script setup lang="ts">
import { h } from "vue";
import { Button, Icon, Tooltip } from "@harjs/vue-ui";
</script>

<template>
  <Tooltip text="Open the column manager">
    <Button
      variant="outlined"
      color="blue"
      shape="square"
      aria-label="Open the column manager"
      :icon="{ element: h(Icon, { icon: 'Info' }) }"
    />
  </Tooltip>
</template>
