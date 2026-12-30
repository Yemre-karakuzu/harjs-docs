<script setup lang="ts">
import { Button, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Button color="primary" full-width>Full width</Button>
    <Button variant="outlined" color="primary" full-width>Full width outlined</Button>
  </Flex>
</template>
