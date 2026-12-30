<script setup lang="ts">
import { Alert, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)" width="100%">
    <Alert
      status="information"
      heading="Scheduled maintenance"
      message="The dashboard will be read-only on Sunday between 02:00 and 03:00."
    />
    <Alert
      status="danger"
      heading="Payment failed"
      message="The card was declined. Update the billing details to continue."
    />
  </Flex>
</template>
