<script setup lang="ts">
import { Alert, Button, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Alert status="warning">
    <Flex align-items="center" justify-content="space-between" gap="var(--space-12)" flex-wrap="wrap">
      <div>
        <strong>Review the API contract.</strong>
        Two endpoints drifted from the spec.
      </div>
      <Button variant="outlined" color="primary" size="sm">Open diff</Button>
    </Flex>
  </Alert>
</template>
