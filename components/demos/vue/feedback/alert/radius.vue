<script setup lang="ts">
import { Alert, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const radii = ["0", "4", "8", "16"] as const;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)" width="100%">
    <Alert
      v-for="radius in radii"
      :key="radius"
      status="information"
      :border="{ radius }"
      :message="`border.radius = ${radius}`"
    />
  </Flex>
</template>
