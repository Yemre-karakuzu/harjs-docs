<script setup lang="ts">
import { Button, GridSystem, Tooltip } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
    <Tooltip text="Preferred side: top" direction="top">
      <Button variant="outlined" color="primary">Top</Button>
    </Tooltip>
    <Tooltip text="Preferred side: right" direction="right">
      <Button variant="outlined" color="primary">Right</Button>
    </Tooltip>
    <Tooltip text="Preferred side: bottom" direction="bottom">
      <Button variant="outlined" color="primary">Bottom</Button>
    </Tooltip>
    <Tooltip text="Preferred side: left" direction="left">
      <Button variant="outlined" color="primary">Left</Button>
    </Tooltip>
  </Flex>
</template>
