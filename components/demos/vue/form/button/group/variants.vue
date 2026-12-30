<script setup lang="ts">
import { Button, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-direction="column" align-items="flex-start" gap="var(--space-16)">
    <Button.Group variant="filled" color="primary">
      <Button>One</Button>
      <Button>Two</Button>
      <Button>Three</Button>
    </Button.Group>
    <Button.Group variant="outlined" color="primary" size="sm">
      <Button>One</Button>
      <Button>Two</Button>
      <Button>Three</Button>
    </Button.Group>
  </Flex>
</template>
