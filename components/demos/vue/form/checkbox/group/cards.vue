<script setup lang="ts">
import { Checkbox, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Checkbox.Group title="Vertical" orientation="vertical" variant="outlined">
      <Checkbox.Card title="Starter" description="For small teams getting started." default-value />
      <Checkbox.Card title="Pro" description="Unlimited projects and priority support." />
    </Checkbox.Group>
    <Checkbox.Group title="Horizontal" orientation="horizontal" variant="outlined">
      <Checkbox.Card title="Starter" description="For small teams getting started." default-value />
      <Checkbox.Card title="Pro" description="Unlimited projects and priority support." />
    </Checkbox.Group>
  </Flex>
</template>
