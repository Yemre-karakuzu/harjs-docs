<script setup lang="ts">
import { Button, GridSystem, useNotification } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const notification = useNotification();

function show(seconds: number) {
  notification.information(`Held for ${seconds} seconds`, {
    message: "Close dismisses immediately and clears the timeout.",
    duration: seconds * 1000,
  });
}
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-8)">
    <Button variant="outlined" color="primary" @click="show(3)">3 Seconds</Button>
    <Button variant="outlined" color="primary" @click="show(8)">8 Seconds</Button>
  </Flex>
</template>
