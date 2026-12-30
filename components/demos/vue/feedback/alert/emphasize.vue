<script setup lang="ts">
import { Alert, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)" width="100%">
    <Alert status="danger" message="The email field is required." :emphasize="['email']" />
    <Alert
      status="warning"
      message="Replace production with staging before you deploy."
      :emphasize="['production', 'staging']"
    />
  </Flex>
</template>
