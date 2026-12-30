<script setup lang="ts">
import { Button, GridSystem, ToggleTip } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const GAPS = [0, 8, 24];
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
    <ToggleTip
      v-for="gap in GAPS"
      :key="gap"
      :content="`${gap}px away from the button.`"
      :config="{ gap, locale: 'en' }"
    >
      <Button variant="outlined" color="gray">{{ `${gap}px` }}</Button>
    </ToggleTip>
  </Flex>
</template>
