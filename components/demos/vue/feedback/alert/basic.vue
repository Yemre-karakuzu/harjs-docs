<script setup lang="ts">
import { Alert, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)" width="100%">
    <Alert status="success" message="Aurora is live. The production slot is yours." />
    <Alert status="warning" message="Two API contracts drifted. Merge stays blocked until review lands." />
  </Flex>
</template>
